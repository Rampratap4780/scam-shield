package com.example.scamshieldapp

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import android.provider.Telephony
import android.util.Log
import okhttp3.Call
import okhttp3.Callback
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONObject
import java.io.IOException

class SmsReceiver : BroadcastReceiver() {

    companion object {
        const val BASE_URL = "https://scam-shield-rose.vercel.app"
        const val CHANNEL_ID = "scam_alert_channel"
    }

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Telephony.Sms.Intents.SMS_RECEIVED_ACTION) {
            val messages = Telephony.Sms.Intents.getMessagesFromIntent(intent)

            for (message in messages) {
                val sender = message.originatingAddress ?: "Unknown"
                val body = message.messageBody ?: ""

                Log.d("SmsReceiver", "SMS from $sender: $body")

                sendToBackend(context, body, sender)
            }
        }
    }

    private fun sendToBackend(context: Context, messageBody: String, sender: String) {
        val client = OkHttpClient()

        val jsonBody = JSONObject().apply {
            put("message", messageBody)
            put("phoneNumber", sender)
            put("city", "Unknown")
            put("source", "sms")
        }

        val mediaType = "application/json; charset=utf-8".toMediaType()
        val requestBody = jsonBody.toString().toRequestBody(mediaType)

        val request = Request.Builder()
            .url("$BASE_URL/api/analyze")
            .post(requestBody)
            .build()

        client.newCall(request).enqueue(object : Callback {
            override fun onFailure(call: Call, e: IOException) {
                Log.e("SmsReceiver", "Failed to send SMS to backend: ${e.message}")
            }

            override fun onResponse(call: Call, response: okhttp3.Response) {
                val responseBody = response.body?.string()
                Log.d("SmsReceiver", "Backend response: ${response.code} - $responseBody")

                if (response.isSuccessful && responseBody != null) {
                    try {
                        val json = JSONObject(responseBody)
                        val result = json.getJSONObject("result")
                        val riskLevel = result.getString("riskLevel")
                        val riskScore = result.getInt("riskScore")
                        val reasoning = result.getString("reasoning")

                        if (riskLevel == "High" || riskLevel == "Medium") {
                            showNotification(context, riskLevel, riskScore, reasoning)
                        }
                    } catch (e: Exception) {
                        Log.e("SmsReceiver", "Failed to parse response: ${e.message}")
                    }
                }
                response.close()
            }
        })
    }

    private fun showNotification(context: Context, riskLevel: String, riskScore: Int, reasoning: String) {
        val notificationManager =
            context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "Scam Alerts",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Alerts for detected scam messages"
            }
            notificationManager.createNotificationChannel(channel)
        }

        // Android 13+ mein notification permission check zaroori hai, warna crash hoga
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val hasPermission = androidx.core.content.ContextCompat.checkSelfPermission(
                context, android.Manifest.permission.POST_NOTIFICATIONS
            ) == android.content.pm.PackageManager.PERMISSION_GRANTED

            if (!hasPermission) {
                Log.e("SmsReceiver", "Notification permission not granted, skipping notification")
                return
            }
        }

        val title = if (riskLevel == "High") {
            "⚠️ High Risk Scam Detected!"
        } else {
            "⚠️ Suspicious Message Detected"
        }

        val notification = NotificationCompat.Builder(context, CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_alert)
            .setContentTitle(title)
            .setContentText("Risk Score: $riskScore/100 — $reasoning")
            .setStyle(NotificationCompat.BigTextStyle().bigText(reasoning))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .build()

        notificationManager.notify(System.currentTimeMillis().toInt(), notification)
    }
}