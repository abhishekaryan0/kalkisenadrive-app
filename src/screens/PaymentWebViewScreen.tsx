import React, { useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import colors from '../theme/colors';
import Feather from 'react-native-vector-icons/Feather';
import { checkPaymentStatus } from '../api';

interface PaymentWebViewScreenProps {
    navigation: any;
    route: {
        params: {
            payment_url: string;
            form_data: Record<string, string>;
            order_id?: string;
            title: string;
            amount: number;
        };
    };
}

const PaymentWebViewScreen: React.FC<PaymentWebViewScreenProps> = ({ navigation, route }) => {
    const { payment_url, form_data, order_id, title, amount } = route.params;
    const webViewRef = useRef<WebView>(null);
    const [loading, setLoading] = useState(true);
    const [canGoBack, setCanGoBack] = useState(false);

    // Generate HTML that auto-submits the form (matching your HTML implementation)
    const generateAutoSubmitHTML = () => {
        const formInputs = Object.entries(form_data || {})
            .map(([key, value]) => `<input type="hidden" name="${key}" value="${value}" />`)
            .join('\n');

        return `
<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Payment Gateway</title>
    <style>
        body {
            margin: 0;
            padding: 20px;
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: #f5f5f5;
        }
        .loading {
            text-align: center;
            color: #666;
        }
        .spinner {
            border: 4px solid #f3f3f3;
            border-top: 4px solid ${colors.primary};
            border-radius: 50%;
            width: 40px;
            height: 40px;
            animation: spin 1s linear infinite;
            margin: 20px auto;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    </style>
</head>
<body>
    <div class="loading">
        <div class="spinner"></div>
        <p>Redirecting to payment gateway...</p>
    </div>
    <form id="paymentForm" method="POST" action="${payment_url}">
        ${formInputs}
    </form>
    <script>
        // Auto-submit form on page load
        window.onload = function() {
            document.getElementById('paymentForm').submit();
        };
    </script>
</body>
</html>
        `;
    };

    const handleNavigationStateChange = (navState: any) => {
        setCanGoBack(navState.canGoBack);
        setLoading(navState.loading);

        // Check if we're on a success/failure/callback URL
        const url = navState.url?.toLowerCase() || '';

        // Common payment callback patterns
        if (url.includes('success') || url.includes('complete') || url.includes('callback')) {
            // Check payment status
            if (order_id) {
                checkPaymentStatusAndNavigate(order_id);
            }
        }
    };

    const checkPaymentStatusAndNavigate = async (orderId: string) => {
        try {
            setLoading(true);
            const result = await checkPaymentStatus({ order_id: orderId });

            if (result.success && result.data) {
                const status = result.data.status?.toUpperCase();

                if (status === 'SUCCESS' || status === 'COMPLETED') {
                    navigation.replace('PaymentSuccess', { title, amount });
                } else if (status === 'FAILED' || status === 'CANCELLED') {
                    navigation.replace('PaymentFailed', { title, amount });
                } else {
                    Alert.alert('Payment Status', `Your payment is ${status || 'pending'}. Please wait...`);
                }
            }
        } catch (error) {
            console.error('Status check error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleGoBack = () => {
        if (canGoBack && webViewRef.current) {
            webViewRef.current.goBack();
        } else {
            Alert.alert(
                'Cancel Payment?',
                'Are you sure you want to cancel this payment?',
                [
                    { text: 'No', style: 'cancel' },
                    {
                        text: 'Yes',
                        style: 'destructive',
                        onPress: () => navigation.goBack(),
                    },
                ]
            );
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* HEADER */}
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        onPress={handleGoBack}
                        style={styles.backRow}
                    >
                        <Feather name="arrow-left" size={20} color={colors.white} />
                        <Text style={styles.backText}>Back</Text>
                    </TouchableOpacity>

                    <Text style={styles.headerTitle} numberOfLines={1} ellipsizeMode="tail">
                        {title}
                    </Text>

                    {loading && (
                        <ActivityIndicator
                            size="small"
                            color={colors.white}
                            style={styles.loadingIndicator}
                        />
                    )}
                </View>

                {/* WEBVIEW */}
                <WebView
                    ref={webViewRef}
                    source={{ html: generateAutoSubmitHTML() }}
                    onNavigationStateChange={handleNavigationStateChange}
                    onLoadStart={() => setLoading(true)}
                    onLoadEnd={() => setLoading(false)}
                    style={styles.webview}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    startInLoadingState={true}
                    renderLoading={() => (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={colors.primary} />
                            <Text style={styles.loadingText}>Loading payment gateway...</Text>
                        </View>
                    )}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 12,
        backgroundColor: colors.background,
    },
    backRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10,
    },
    backText: {
        color: colors.white,
        fontSize: 14,
        marginLeft: 6,
    },
    headerTitle: {
        flex: 1,
        color: colors.white,
        fontSize: 18,
        fontWeight: '600',
    },
    loadingIndicator: {
        marginLeft: 10,
    },
    webview: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff',
    },
    loadingText: {
        marginTop: 12,
        color: colors.text,
        fontSize: 14,
    },
});

export default PaymentWebViewScreen;





