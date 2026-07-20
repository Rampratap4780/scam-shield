package com.example.scamshieldapp

import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import android.telephony.TelephonyManager
import androidx.core.app.NotificationCompat
import android.util.Log
import okhttp3.Call
import okhttp3.Callback
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONObject
import java.io.IOException

class CallReceiver : BroadcastReceiver() {

    companion object {
        const val BASE_URL = "https://scam-shield-rose.vercel.app"
        const val CALL_CHANNEL_ID = "call_alert_channel"
    }

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == TelephonyManager.ACTION_PHONE_STATE_CHANGED) {
            val state = intent.getStringExtra(TelephonyManager.EXTRA_STATE)

            if (state == TelephonyManager.EXTRA_STATE_RINGING) {
                val incomingNumber = intent.getStringExtra(TelephonyManager.EXTRA_INCOMING_NUMBER)

                if (!incomingNumber.isNullOrEmpty()) {
                    Log.d("CallReceiver", "Incoming call from: $incomingNumber")
                    checkNumberWithBackend(context, incomingNumber)
                }
            }
        }
    }

    private fun checkNumberWithBackend(context: Context, phoneNumber: String) {
        val client = OkHttpClient()

        val request = Request.Builder()
            .url("$BASE_URL/api/check-number?phoneNumber=$phoneNumber")
            .get()
            .build()

        client.newCall(request).enqueue(object : Callback {
            override fun onFailure(call: Call, e: IOException) {
                Log.e("CallReceiver", "Failed to check number: ${e.message}")
            }

            override fun onResponse(call: Call, response: okhttp3.Response) {
                val responseBody = response.body?.string()
                Log.d("CallReceiver", "Check-number response: $responseBody")

                if (response.isSuccessful && responseBody != null) {
                    try {
                        val json = JSONObject(responseBody)
                        val isFlagged = json.optBoolean("isFlagged", false)

                        if (isFlagged) {
                            val reportCount = json.optInt("reportCount", 0)
                            val riskLevel = json.optString("riskLevel", "Medium")
                            showCallWarning(context, phoneNumber, reportCount, riskLevel)
                        }
                    } catch (e: Exception) {
                        Log.e("CallReceiver", "Failed to parse response: ${e.message}")
                    }
                }
                response.close()
            }
        })
    }

    private fun showCallWarning(context: Context, number: String, reportCount: Int, riskLevel: String) {
        val notificationManager =
            context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CALL_CHANNEL_ID,
                "Call Warnings",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Warnings for known scam call numbers"
            }
            notificationManager.createNotificationChannel(channel)
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val hasPermission = androidx.core.content.ContextCompat.checkSelfPermission(
                context, android.Manifest.permission.POST_NOTIFICATIONS
            ) == android.content.pm.PackageManager.PERMISSION_GRANTED

            if (!hasPermission) {
                Log.e("CallReceiver", "Notification permission not granted, skipping")
                return
            }
        }

        val notification = NotificationCompat.Builder(context, CALL_CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_dialog_alert)
            .setContentTitle("⚠️ Known Scam Number Calling!")
            .setContentText("$number has been reported $reportCount time(s) — Risk: $riskLevel")
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .build()

        notificationManager.notify(System.currentTimeMillis().toInt(), notification)
    }
}