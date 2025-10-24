import React from 'react';
import { View, Button, StyleSheet, Alert } from 'react-native';
import { WebView } from 'react-native-webview';

export default function WebViewPage() {
  // Local HTML content for WebView (so you don't need an external website)
  const htmlContent = `
    <html>
      <head><title>Example WebView</title></head>
      <body style="display:flex;justify-content:center;align-items:center;height:100%;flex-direction:column;">
        <h1>Welcome to WebView!</h1>
        <p>This is an embedded HTML page inside your app.</p>
      </body>
    </html>
  `;

  // Function to trigger delayed notifications (simulated with Alert)
  const triggerNotification = (title: string, message: string, delaySeconds: number) => {
    setTimeout(() => {
      Alert.alert(title, message);
    }, delaySeconds * 1000);
  };

  return (
    <View style={styles.container}>
      {/* WebView showing local HTML content */}
      <WebView
        originWhitelist={['*']}
        source={{ html: htmlContent }}
        style={styles.webview}
      />

      {/* Buttons for notifications */}
      <View style={styles.buttonsContainer}>
        <Button
          title="Notify 1"
          onPress={() => triggerNotification('Notification 1', 'This is your first alert!', 2)}
        />
        <Button
          title="Notify 2"
          onPress={() => triggerNotification('Notification 2', 'This is your second alert!', 5)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  webview: {
    flex: 1,
    borderWidth: 0
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#f0f0f0',
  },
});
