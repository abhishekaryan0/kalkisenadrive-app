import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://kalkisena.sajilobookings.com';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;
    gender: string;
    date_of_birth: string;
    avatar?: string; // Local file URI for upload
}

export interface VerifyRegistrationOtpRequest {
    email: string;
    otp: string;
}

export interface ForgotPasswordRequest {
    email: string;
}

export interface VerifyResetOtpRequest {
    email: string;
    otp: string;
}

export interface ResetPasswordRequest {
    email: string;
    otp: string;
    password: string;
    password_confirmation: string;
    token?: string;
}

export interface JoinKalkiSenaClinicRequest {
    user_id: number;
    full_name: string;
    mobile_number: string;
    family_members: number;
    email: string;
}

export interface RegisterCoachingRequest {
    user_id: number;
    entrance_preparation: string;
    coaching_subject: string;
}

export interface RegisterHostelRequest {
    user_id: number;
    full_name: string;
    mobile_number: string;
    email: string;
    hostel_location: string;
}

export interface DriverRegistrationRequest {
    user_id: number;
    full_name: string;
    date_of_birth: string;
    gender: string;
    phone_number: string;
    email: string;
    vehicle_type: string;
    make: string;
    model: string;
    year_of_manufacture: string;
    driving_license_back?: string; // file path or URI
    vehicle_registration_front?: string; // file path or URI
    insurance_certificate?: string; // file path or URI
    citizenship_front?: string; // file path or URI
    citizenship_back?: string; // file path or URI
    number_plate_front?: string; // file path or URI
    number_plate_back?: string; // file path or URI
}

export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
}

export const login = async (data: LoginRequest): Promise<ApiResponse> => {
    try {
        console.log('Login request:', data);
        const response = await fetch(`${BASE_URL}/api/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        console.log('Login response status:', response.status);
        
        if (!response.ok) {
            console.log('HTTP error:', response.status, response.statusText);
            
            // Handle 401 Unauthorized errors
            if (response.status === 401) {
                // Always return the standard error message for invalid credentials
                return {
                    success: false,
                    message: 'Your Email or Password are incorrect.\nPlease try again!',
                };
            }
            
            // Handle 422 validation errors
            if (response.status === 422) {
                const errorResult = await response.json();
                console.log('422 Validation error:', errorResult);
                
                // Handle Laravel-style validation errors
                if (errorResult.errors) {
                    const errorMessages = Object.values(errorResult.errors).flat();
                    return {
                        success: false,
                        message: errorMessages.join('\n'),
                    };
                }
                
                return {
                    success: false,
                    message: errorResult.message || 'Validation failed. Please check your credentials.',
                };
            }
            
            // For other errors (like 400, 403, etc.), return standard message
            return {
                success: false,
                message: 'Your Email or Password are incorrect.\nPlease try again!',
            };
        }

        const result = await response.json();
        console.log('Login API response:', result);

        // Handle different API response formats
        if (result.success === true || result.success === "true") {
            if (result.data?.token) {
                await AsyncStorage.setItem('token', result.data.token);
                await AsyncStorage.setItem('user', JSON.stringify(result.data.user));
            }
            return {
                success: true,
                message: result.message || 'Login successful',
                data: result.data
            };
        }

        // Check for token in different locations
        if (result.token || result.data?.token) {
            const token = result.token || result.data.token;
            await AsyncStorage.setItem('token', token);
            if (result.user || result.data?.user) {
                await AsyncStorage.setItem('user', JSON.stringify(result.user || result.data.user));
            }
            return {
                success: true,
                message: result.message || 'Login successful',
                data: result.data || result
            };
        }

        // If we get here, login failed
        return {
            success: false,
            message: 'Your Email or Password are incorrect.\nPlease try again!',
        };
    } catch (error) {
        console.error('Login error:', error);
        return {
            success: false,
            message: 'Network error. Please try again.',
        };
    }
};

export const register = async (data: RegisterRequest): Promise<ApiResponse> => {
    try {
        let body: string | FormData;
        let headers: Record<string, string> = {};

        if (data.avatar) {
            // Use FormData for file upload
            console.log('Creating FormData for avatar upload:', data.avatar);
            const formData = new FormData();
            formData.append('name', data.name);
            formData.append('email', data.email);
            formData.append('phone', data.phone);
            formData.append('password', data.password);
            formData.append('password_confirmation', data.password_confirmation);
            formData.append('gender', data.gender);
            formData.append('date_of_birth', data.date_of_birth);

            // Handle avatar upload
            const avatarUri = data.avatar;
            const fileName = avatarUri.split('/').pop() || 'avatar.jpg';
            const fileType = fileName.includes('.png') ? 'image/png' : 'image/jpeg';

            const avatarData = {
                uri: avatarUri,
                name: fileName,
                type: fileType,
            };
            console.log('Avatar data to upload:', avatarData);
            formData.append('avatar', avatarData as any);

            body = formData;
            console.log('FormData created for registration');
            // Don't set Content-Type for FormData, let fetch set it automatically
        } else {
            console.log('No avatar provided, using JSON registration');
            // Use JSON for regular registration
            body = JSON.stringify({
                name: data.name,
                email: data.email,
                phone: data.phone,
                password: data.password,
                password_confirmation: data.password_confirmation,
                gender: data.gender,
                date_of_birth: data.date_of_birth,
            });
            headers['Content-Type'] = 'application/json';
        }

        const response = await fetch(`${BASE_URL}/api/register`, {
            method: 'POST',
            headers,
            body,
        });

        const result = await response.json();
        console.log('Registration API response:', result);

        // Handle different API response formats
        if (result.success === true) {
            return result;
        }

        // If success is false or undefined, check for errors
        if (result.errors) {
            // Laravel-style validation errors
            const errorMessages = Object.values(result.errors).flat();
            return {
                success: false,
                message: errorMessages.join('\n'),
            };
        }

        if (result.message) {
            return {
                success: false,
                message: result.message,
            };
        }

        // Fallback
        return {
            success: false,
            message: 'Registration failed. Please check your information and try again.',
        };
    } catch (error) {
        console.error('Registration error:', error);
        return {
            success: false,
            message: 'Network error. Please check your internet connection and try again.',
        };
    }
};

export const verifyRegistrationOtp = async (data: VerifyRegistrationOtpRequest): Promise<ApiResponse> => {
    try {
        console.log('Verify Registration OTP request:', data);
        const response = await fetch(`${BASE_URL}/api/verify-registration-otp`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: data.email,
                otp: data.otp,
            }),
        });

        console.log('Verify Registration OTP response status:', response.status);

        if (!response.ok) {
            console.log('HTTP error:', response.status, response.statusText);

            // Handle 422 validation errors
            if (response.status === 422) {
                const errorResult = await response.json();
                console.log('422 Validation error:', errorResult);

                // Handle Laravel-style validation errors
                if (errorResult.errors) {
                    const errorMessages = Object.values(errorResult.errors).flat();
                    return {
                        success: false,
                        message: errorMessages.join('\n'),
                    };
                }

                return {
                    success: false,
                    message: errorResult.message || 'Invalid OTP. Please try again.',
                };
            }

            return {
                success: false,
                message: `HTTP ${response.status}: ${response.statusText}`,
            };
        }

        const result = await response.json();
        console.log('Verify Registration OTP API response:', result);

        // Handle different API response formats
        if (result.success === true || result.success === "true") {
            // If token is provided, store it
            if (result.data?.token) {
                await AsyncStorage.setItem('token', result.data.token);
                await AsyncStorage.setItem('user', JSON.stringify(result.data.user));
            }
            return {
                success: true,
                message: result.message || 'OTP verified successfully',
                data: result.data
            };
        }

        // If we get here, verification failed
        return {
            success: false,
            message: result.message || result.error || 'Invalid OTP. Please try again.',
        };
    } catch (error) {
        console.error('Verify Registration OTP error:', error);
        return {
            success: false,
            message: 'Network error. Please try again.',
        };
    }
};

export const forgotPassword = async (data: ForgotPasswordRequest): Promise<ApiResponse> => {
    try {
        console.log('Forgot Password request:', data);
        const response = await fetch(`${BASE_URL}/api/forgot-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: data.email,
            }),
        });

        console.log('Forgot Password response status:', response.status);

        if (!response.ok) {
            console.log('HTTP error:', response.status, response.statusText);

            // Handle 422 validation errors
            if (response.status === 422) {
                const errorResult = await response.json();
                console.log('422 Validation error:', errorResult);

                // Handle Laravel-style validation errors
                if (errorResult.errors) {
                    const errorMessages = Object.values(errorResult.errors).flat();
                    return {
                        success: false,
                        message: errorMessages.join('\n'),
                    };
                }

                return {
                    success: false,
                    message: errorResult.message || 'Email not found. Please try again.',
                };
            }

            return {
                success: false,
                message: `HTTP ${response.status}: ${response.statusText}`,
            };
        }

        const result = await response.json();
        console.log('Forgot Password API response:', result);

        // Handle different API response formats
        if (result.success === true || result.success === "true") {
            return {
                success: true,
                message: result.message || 'OTP sent successfully',
                data: result.data
            };
        }

        // If we get here, request failed
        return {
            success: false,
            message: result.message || result.error || 'Failed to send OTP. Please try again.',
        };
    } catch (error) {
        console.error('Forgot Password error:', error);
        return {
            success: false,
            message: 'Network error. Please try again.',
        };
    }
};

export const verifyResetOtp = async (data: VerifyResetOtpRequest): Promise<ApiResponse> => {
    try {
        console.log('Verify Reset OTP request:', data);
        const response = await fetch(`${BASE_URL}/api/verify-reset-otp`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: data.email,
                otp: data.otp,
            }),
        });

        console.log('Verify Reset OTP response status:', response.status);

        if (!response.ok) {
            console.log('HTTP error:', response.status, response.statusText);

            // Handle 422 validation errors
            if (response.status === 422) {
                const errorResult = await response.json();
                console.log('422 Validation error:', errorResult);

                // Handle Laravel-style validation errors
                if (errorResult.errors) {
                    const errorMessages = Object.values(errorResult.errors).flat();
                    return {
                        success: false,
                        message: errorMessages.join('\n'),
                    };
                }

                return {
                    success: false,
                    message: errorResult.message || 'Invalid OTP. Please try again.',
                };
            }

            return {
                success: false,
                message: `HTTP ${response.status}: ${response.statusText}`,
            };
        }

        const result = await response.json();
        console.log('Verify Reset OTP API response:', result);

        // Handle different API response formats
        if (result.success === true || result.success === "true") {
            // Extract token from response (could be in result.token, result.data.token, or result.data.reset_token)
            const token = result.token || result.data?.token || result.data?.reset_token || result.reset_token;
            
            return {
                success: true,
                message: result.message || 'OTP verified successfully',
                data: {
                    ...result.data,
                    token: token
                }
            };
        }

        // If we get here, verification failed
        return {
            success: false,
            message: result.message || result.error || 'Invalid OTP. Please try again.',
        };
    } catch (error) {
        console.error('Verify Reset OTP error:', error);
        return {
            success: false,
            message: 'Network error. Please try again.',
        };
    }
};

export const resetPassword = async (data: ResetPasswordRequest): Promise<ApiResponse> => {
    try {
        console.log('Reset Password request:', data);
        
        // Build request body
        const requestBody: any = {
            email: data.email,
            otp: data.otp,
            password: data.password,
            password_confirmation: data.password_confirmation,
        };
        
        // Add token if provided
        if (data.token) {
            requestBody.token = data.token;
        }
        
        const response = await fetch(`${BASE_URL}/api/reset-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        console.log('Reset Password response status:', response.status);

        if (!response.ok) {
            console.log('HTTP error:', response.status, response.statusText);

            // Handle 422 validation errors
            if (response.status === 422) {
                const errorResult = await response.json();
                console.log('422 Validation error:', errorResult);

                // Handle Laravel-style validation errors
                if (errorResult.errors) {
                    const errorMessages = Object.values(errorResult.errors).flat();
                    return {
                        success: false,
                        message: errorMessages.join('\n'),
                    };
                }

                return {
                    success: false,
                    message: errorResult.message || 'Password reset failed. Please try again.',
                };
            }

            return {
                success: false,
                message: `HTTP ${response.status}: ${response.statusText}`,
            };
        }

        const result = await response.json();
        console.log('Reset Password API response:', result);

        // Handle different API response formats
        if (result.success === true || result.success === "true") {
            return {
                success: true,
                message: result.message || 'Password reset successfully',
                data: result.data
            };
        }

        // If we get here, reset failed
        return {
            success: false,
            message: result.message || result.error || 'Password reset failed. Please try again.',
        };
    } catch (error) {
        console.error('Reset Password error:', error);
        return {
            success: false,
            message: 'Network error. Please try again.',
        };
    }
};

export const logout = async (): Promise<ApiResponse> => {
    try {
        const token = await AsyncStorage.getItem('token');
        const response = await fetch(`${BASE_URL}/api/logout`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        const result = await response.json();

        // Clear local storage regardless of API response
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('user');

        return result;
    } catch (error) {
        // Still clear local storage
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('user');

        return {
            success: false,
            message: 'Network error. Logged out locally.',
        };
    }
};

export const getStoredToken = async (): Promise<string | null> => {
    return await AsyncStorage.getItem('token');
};

export const getStoredUser = async (): Promise<any | null> => {
    const userStr = await AsyncStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
};

export const isLoggedIn = async (): Promise<boolean> => {
    const token = await getStoredToken();
    return !!token;
};

export const joinKalkiSenaClinic = async (data: JoinKalkiSenaClinicRequest): Promise<ApiResponse> => {
    try {
        console.log('Join Kalki Sena Clinic request:', data);

        // Get authentication token
        const token = await AsyncStorage.getItem('token');
        console.log('Auth token available:', !!token);

        if (!token) {
            return {
                success: false,
                message: 'Authentication required. Please login first.',
            };
        }

        // First try with JSON (matching Postman request)
        console.log('Attempting with JSON...');

        let response = await fetch(`${BASE_URL}/api/join-kalki-sena`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                user_id: data.user_id,
                full_name: data.full_name,
                mobile_number: data.mobile_number,
                family_members: data.family_members,
                email: data.email,
            }),
        });

        console.log('JSON response status:', response.status);
        console.log('JSON response headers:', Object.fromEntries(response.headers.entries()));

        // If JSON fails with 500, try with FormData
        if (response.status === 500) {
            console.log('JSON failed with 500, trying FormData...');

            const formData = new FormData();
            formData.append('user_id', data.user_id.toString());
            formData.append('full_name', data.full_name);
            formData.append('mobile_number', data.mobile_number);
            formData.append('family_members', data.family_members.toString());
            formData.append('email', data.email);

            response = await fetch(`${BASE_URL}/api/join-kalki-sena`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
                body: formData,
            });

            console.log('FormData response status:', response.status);
        }

        console.log('Final response status:', response.status);

        if (!response.ok) {
            console.log('HTTP error:', response.status, response.statusText);

            // Handle 500 server errors with detailed logging
            if (response.status === 500) {
                console.log('Server error 500 - attempting to read response body');
                try {
                    const errorText = await response.text();
                    console.log('500 Error response body:', errorText);

                    // Try to parse as JSON
                    try {
                        const errorJson = JSON.parse(errorText);
                        console.log('500 Error parsed as JSON:', errorJson);
                    } catch (jsonError) {
                        console.log('500 Error response is not valid JSON');
                    }
                } catch (readError) {
                    console.log('Could not read 500 error response:', readError);
                }
                return {
                    success: false,
                    message: 'Server error. Please try again later or contact support.',
                };
            }

            // Handle 422 validation errors
            if (response.status === 422) {
                return {
                    success: false,
                    message: 'Server error. Please try again later or contact support.',
                };
            }

            // Handle 422 validation errors
            if (response.status === 422) {
                const errorResult = await response.json();
                console.log('422 Validation error:', errorResult);

                // Handle Laravel-style validation errors
                if (errorResult.errors) {
                    const errorMessages = Object.values(errorResult.errors).flat();
                    return {
                        success: false,
                        message: errorMessages.join('\n'),
                    };
                }

                return {
                    success: false,
                    message: errorResult.message || 'Validation failed. Please check your information.',
                };
            }

            return {
                success: false,
                message: `HTTP ${response.status}: ${response.statusText}`,
            };
        }

        const result = await response.json();
        console.log('Join Kalki Sena Clinic API response:', result);

        // Handle different API response formats
        if (result.success === true || result.success === "true") {
            return {
                success: true,
                message: result.message || 'Successfully joined Kalki Sena Clinic',
                data: result.data
            };
        }

        // If success is false or undefined, check for errors
        if (result.errors) {
            // Laravel-style validation errors
            const errorMessages = Object.values(result.errors).flat();
            return {
                success: false,
                message: errorMessages.join('\n'),
            };
        }

        if (result.message) {
            return {
                success: false,
                message: result.message,
            };
        }

        // Fallback
        return {
            success: false,
            message: 'Failed to join Kalki Sena Clinic. Please try again.',
        };
    } catch (error) {
        console.error('Join Kalki Sena Clinic error:', error);
        return {
            success: false,
            message: 'Network error. Please check your internet connection and try again.',
        };
    }
};

export const registerCoaching = async (data: RegisterCoachingRequest): Promise<ApiResponse> => {
    try {
        console.log('Register Coaching request:', data);

        // Get authentication token
        const token = await AsyncStorage.getItem('token');
        console.log('Auth token available:', !!token);

        if (!token) {
            return {
                success: false,
                message: 'Authentication required. Please login first.',
            };
        }

        // Try with JSON (matching expected API format)
        console.log('Attempting with JSON...');

        const response = await fetch(`${BASE_URL}/api/register-coaching`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                user_id: data.user_id,
                entrance_preparation: data.entrance_preparation,
                coaching_subject: data.coaching_subject,
            }),
        });

        console.log('Register Coaching response status:', response.status);

        if (!response.ok) {
            console.log('HTTP error:', response.status, response.statusText);

            // Handle 500 server errors with detailed logging
            if (response.status === 500) {
                console.log('Server error 500 - attempting to read response body');
                try {
                    const errorText = await response.text();
                    console.log('500 Error response body:', errorText);

                    // Try to parse as JSON
                    try {
                        const errorJson = JSON.parse(errorText);
                        console.log('500 Error parsed as JSON:', errorJson);
                    } catch (jsonError) {
                        console.log('500 Error response is not valid JSON');
                    }
                } catch (readError) {
                    console.log('Could not read 500 error response:', readError);
                }
                return {
                    success: false,
                    message: 'Server error. Please try again later or contact support.',
                };
            }

            // Handle 422 validation errors
            if (response.status === 422) {
                const errorResult = await response.json();
                console.log('422 Validation error:', errorResult);

                // Handle Laravel-style validation errors
                if (errorResult.errors) {
                    const errorMessages = Object.values(errorResult.errors).flat();
                    return {
                        success: false,
                        message: errorMessages.join('\n'),
                    };
                }

                return {
                    success: false,
                    message: errorResult.message || 'Validation failed. Please check your information.',
                };
            }

            return {
                success: false,
                message: `HTTP ${response.status}: ${response.statusText}`,
            };
        }

        const result = await response.json();
        console.log('Register Coaching API response:', result);

        // Handle different API response formats
        if (result.success === true || result.success === "true") {
            return {
                success: true,
                message: result.message || 'Successfully registered for coaching',
                data: result.data
            };
        }

        // If success is false or undefined, check for errors
        if (result.errors) {
            // Laravel-style validation errors
            const errorMessages = Object.values(result.errors).flat();
            return {
                success: false,
                message: errorMessages.join('\n'),
            };
        }

        if (result.message) {
            return {
                success: false,
                message: result.message,
            };
        }

        // Fallback
        return {
            success: false,
            message: 'Failed to register for coaching. Please try again.',
        };
    } catch (error) {
        console.error('Register Coaching error:', error);
        return {
            success: false,
            message: 'Network error. Please check your internet connection and try again.',
        };
    }
};

export const registerHostel = async (data: RegisterHostelRequest): Promise<ApiResponse> => {
    try {
        console.log('Register Hostel request:', data);

        // Get authentication token
        const token = await AsyncStorage.getItem('token');
        console.log('Auth token available:', !!token);

        if (!token) {
            return {
                success: false,
                message: 'Authentication required. Please login first.',
            };
        }

        const response = await fetch(`${BASE_URL}/api/register-hostel`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                user_id: data.user_id,
                full_name: data.full_name,
                mobile_number: data.mobile_number,
                email: data.email,
                hostel_location: data.hostel_location,
            }),
        });

        console.log('Register Hostel response status:', response.status);

        if (!response.ok) {
            console.log('HTTP error:', response.status, response.statusText);

            // Handle 500 server errors with detailed logging
            if (response.status === 500) {
                console.log('Server error 500 - attempting to read response body');
                try {
                    const errorText = await response.text();
                    console.log('500 Error response body:', errorText);

                    // Try to parse as JSON
                    try {
                        const errorJson = JSON.parse(errorText);
                        console.log('500 Error parsed as JSON:', errorJson);
                    } catch (jsonError) {
                        console.log('500 Error response is not valid JSON');
                    }
                } catch (readError) {
                    console.log('Could not read 500 error response:', readError);
                }
                return {
                    success: false,
                    message: 'Server error. Please try again later or contact support.',
                };
            }

            // Handle 422 validation errors
            if (response.status === 422) {
                const errorResult = await response.json();
                console.log('422 Validation error:', errorResult);

                // Handle Laravel-style validation errors
                if (errorResult.errors) {
                    const errorMessages = Object.values(errorResult.errors).flat();
                    return {
                        success: false,
                        message: errorMessages.join('\n'),
                    };
                }

                return {
                    success: false,
                    message: errorResult.message || 'Validation failed. Please check your information.',
                };
            }

            return {
                success: false,
                message: `HTTP ${response.status}: ${response.statusText}`,
            };
        }

        const result = await response.json();
        console.log('Register Hostel API response:', result);

        // Handle different API response formats
        if (result.success === true || result.success === "true") {
            return {
                success: true,
                message: result.message || 'Successfully registered for hostel',
                data: result.data
            };
        }

        // If success is false or undefined, check for errors
        if (result.errors) {
            // Laravel-style validation errors
            const errorMessages = Object.values(result.errors).flat();
            return {
                success: false,
                message: errorMessages.join('\n'),
            };
        }

        if (result.message) {
            return {
                success: false,
                message: result.message,
            };
        }

        // Fallback
        return {
            success: false,
            message: 'Failed to register for hostel. Please try again.',
        };
    } catch (error) {
        console.error('Register Hostel error:', error);
        return {
            success: false,
            message: 'Network error. Please check your internet connection and try again.',
        };
    }
};

export const driverRegistration = async (data: DriverRegistrationRequest): Promise<ApiResponse> => {
    try {
        console.log('Driver Registration request:', data);

        // Get authentication token
        const token = await AsyncStorage.getItem('token');
        console.log('Auth token available:', !!token);

        if (!token) {
            return {
                success: false,
                message: 'Authentication required. Please login first.',
            };
        }

        // Temporarily use JSON instead of FormData to test
        const jsonData = {
            user_id: data.user_id,
            full_name: data.full_name,
            date_of_birth: data.date_of_birth,
            gender: data.gender,
            phone_number: data.phone_number,
            email: data.email,
            vehicle_type: data.vehicle_type,
            make: data.make,
            model: data.model,
            year_of_manufacture: data.year_of_manufacture,
            // Comment out file fields for now
            // driving_license_back: data.driving_license_back,
            // vehicle_registration_front: data.vehicle_registration_front,
            // insurance_certificate: data.insurance_certificate,
            // citizenship_front: data.citizenship_front,
            // citizenship_back: data.citizenship_back,
            // number_plate_front: data.number_plate_front,
            // number_plate_back: data.number_plate_back,
        };

        console.log('Sending JSON data:', jsonData);

        const response = await fetch(`${BASE_URL}/api/driver-registration`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify(jsonData),
        });

        console.log('Driver Registration response status:', response.status);
        console.log('Driver Registration response headers:', response.headers);

        if (!response.ok) {
            console.log('HTTP error:', response.status, response.statusText);

            // Handle 500 server errors with detailed logging
            if (response.status === 500) {
                console.log('Server error 500 - attempting to read response body');
                try {
                    const errorText = await response.text();
                    console.log('500 Error response body:', errorText);

                    // Try to parse as JSON
                    try {
                        const errorJson = JSON.parse(errorText);
                        console.log('500 Error parsed as JSON:', errorJson);
                    } catch (jsonError) {
                        console.log('500 Error response is not valid JSON');
                    }
                } catch (readError) {
                    console.log('Could not read 500 error response:', readError);
                }
                return {
                    success: false,
                    message: 'Server error. Please try again later or contact support.',
                };
            }

            // Handle 422 validation errors
            if (response.status === 422) {
                const errorResult = await response.json();
                console.log('422 Validation error:', errorResult);

                // Handle Laravel-style validation errors
                if (errorResult.errors) {
                    const errorMessages = Object.values(errorResult.errors).flat();
                    return {
                        success: false,
                        message: errorMessages.join('\n'),
                    };
                }

                return {
                    success: false,
                    message: errorResult.message || 'Validation failed. Please check your information.',
                };
            }

            return {
                success: false,
                message: `HTTP ${response.status}: ${response.statusText}`,
            };
        }

        const result = await response.json();
        console.log('Driver Registration API response:', result);

        // Handle different API response formats
        if (result.success === true || result.success === "true") {
            return {
                success: true,
                message: result.message || 'Successfully registered as driver',
                data: result.data
            };
        }

        // If success is false or undefined, check for errors
        if (result.errors) {
            // Laravel-style validation errors
            const errorMessages = Object.values(result.errors).flat();
            return {
                success: false,
                message: errorMessages.join('\n'),
            };
        }

        if (result.message) {
            return {
                success: false,
                message: result.message,
            };
        }

        // Fallback
        return {
            success: false,
            message: 'Failed to register as driver. Please try again.',
        };
    } catch (error) {
        console.error('Driver Registration error:', error);
        return {
            success: false,
            message: 'Network error. Please check your internet connection and try again.',
        };
    }
};

// ==================== NEPAL PAYMENT GATEWAY ====================

export interface GetServiceChargeRequest {
    amount: number | string;
    instrument_code: string; // ESEWA, KHALTI, etc.
}

export interface CreatePaymentRequest {
    amount: number | string;
    order_id?: string; // Optional
}

export interface CheckPaymentStatusRequest {
    order_id: string;
}

export interface PaymentInstrument {
    code: string;
    name: string;
    // Add other fields as per API response
}

export interface ServiceChargeResponse {
    service_charge: number;
    total_amount: number;
    // Add other fields as per API response
}

export interface CreatePaymentResponse {
    payment_url: string;
    form_data: Record<string, string>;
    order_id?: string;
    // Add other fields as per API response
}

export interface PaymentStatusResponse {
    status: string; // SUCCESS, PENDING, FAILED, etc.
    order_id: string;
    amount?: number;
    // Add other fields as per API response
}

/**
 * Get available payment instruments (eSewa, Khalti, etc.)
 */
export const getPaymentInstruments = async (): Promise<ApiResponse<PaymentInstrument[]>> => {
    try {
        console.log('Get Payment Instruments request');

        const token = await AsyncStorage.getItem('token');
        if (!token) {
            return {
                success: false,
                message: 'Authentication required. Please login first.',
            };
        }

        const response = await fetch(`${BASE_URL}/api/nepal-payment/instruments`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}),
        });

        console.log('Get Payment Instruments response status:', response.status);

        if (!response.ok) {
            const errorResult = await response.json();
            console.log('Error response:', errorResult);

            if (errorResult.errors) {
                const errorMessages = Object.values(errorResult.errors).flat();
                return {
                    success: false,
                    message: errorMessages.join('\n'),
                };
            }

            return {
                success: false,
                message: errorResult.message || 'Failed to fetch payment instruments.',
            };
        }

        const result = await response.json();
        console.log('Get Payment Instruments API response:', result);

        if (result.success === true || result.success === "true") {
            return {
                success: true,
                message: result.message || 'Payment instruments fetched successfully',
                data: result.data || result.instruments || []
            };
        }

        return {
            success: false,
            message: result.message || 'Failed to fetch payment instruments.',
        };
    } catch (error) {
        console.error('Get Payment Instruments error:', error);
        return {
            success: false,
            message: 'Network error. Please check your internet connection and try again.',
        };
    }
};

/**
 * Get service charge for a payment amount and instrument
 */
export const getServiceCharge = async (data: GetServiceChargeRequest): Promise<ApiResponse<ServiceChargeResponse>> => {
    try {
        console.log('Get Service Charge request:', data);

        const token = await AsyncStorage.getItem('token');
        if (!token) {
            return {
                success: false,
                message: 'Authentication required. Please login first.',
            };
        }

        const response = await fetch(`${BASE_URL}/api/nepal-payment/service-charge`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount: data.amount,
                instrument_code: data.instrument_code,
            }),
        });

        console.log('Get Service Charge response status:', response.status);

        if (!response.ok) {
            const errorResult = await response.json();
            console.log('Error response:', errorResult);

            if (errorResult.errors) {
                const errorMessages = Object.values(errorResult.errors).flat();
                return {
                    success: false,
                    message: errorMessages.join('\n'),
                };
            }

            return {
                success: false,
                message: errorResult.message || 'Failed to get service charge.',
            };
        }

        const result = await response.json();
        console.log('Get Service Charge API response:', result);

        if (result.success === true || result.success === "true") {
            return {
                success: true,
                message: result.message || 'Service charge fetched successfully',
                data: result.data || result
            };
        }

        return {
            success: false,
            message: result.message || 'Failed to get service charge.',
        };
    } catch (error) {
        console.error('Get Service Charge error:', error);
        return {
            success: false,
            message: 'Network error. Please check your internet connection and try again.',
        };
    }
};

/**
 * Create payment and get payment URL with form data
 */
export const createPayment = async (data: CreatePaymentRequest): Promise<ApiResponse<CreatePaymentResponse>> => {
    try {
        console.log('Create Payment request:', data);

        const token = await AsyncStorage.getItem('token');
        if (!token) {
            return {
                success: false,
                message: 'Authentication required. Please login first.',
            };
        }

        const requestBody: any = {
            amount: data.amount,
        };

        if (data.order_id) {
            requestBody.order_id = data.order_id;
        }

        console.log('Sending request to:', `${BASE_URL}/api/nepal-payment/create`);
        console.log('Request body:', requestBody);
        console.log('Token available:', !!token);

        const response = await fetch(`${BASE_URL}/api/nepal-payment/create`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        console.log('Create Payment response status:', response.status);

        if (!response.ok) {
            let errorResult;
            try {
                errorResult = await response.json();
            } catch (e) {
                // If response is not JSON, get text
                const errorText = await response.text();
                console.log('Error response (text):', errorText);
                return {
                    success: false,
                    message: `Payment failed: ${response.status} ${response.statusText}. ${errorText || 'Please try again.'}`,
                };
            }
            
            console.log('Error response:', errorResult);
            console.log('Response status:', response.status);

            if (errorResult.errors) {
                const errorMessages = Object.values(errorResult.errors).flat();
                return {
                    success: false,
                    message: errorMessages.join('\n'),
                };
            }

            return {
                success: false,
                message: errorResult.message || `Failed to create payment. (Status: ${response.status})`,
            };
        }

        const result = await response.json();
        console.log('Create Payment API response:', result);

        // Check if we have payment_url (like HTML - it uses response directly)
        const payment_url = result.payment_url || result.data?.payment_url;
        
        if (payment_url) {
            return {
                success: true,
                message: result.message || 'Payment created successfully',
                data: {
                    payment_url: payment_url,
                    form_data: result.form_data || result.data?.form_data || {},
                    order_id: result.order_id || result.data?.order_id,
                }
            };
        }

        // If no payment_url, return error
        return {
            success: false,
            message: result.message || 'Failed to create payment. Payment URL not received.',
        };
    } catch (error) {
        console.error('Create Payment error:', error);
        return {
            success: false,
            message: 'Network error. Please check your internet connection and try again.',
        };
    }
};

/**
 * Check payment status by order ID
 */
export const checkPaymentStatus = async (data: CheckPaymentStatusRequest): Promise<ApiResponse<PaymentStatusResponse>> => {
    try {
        console.log('Check Payment Status request:', data);

        const token = await AsyncStorage.getItem('token');
        if (!token) {
            return {
                success: false,
                message: 'Authentication required. Please login first.',
            };
        }

        const response = await fetch(`${BASE_URL}/api/nepal-payment/status`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                order_id: data.order_id,
            }),
        });

        console.log('Check Payment Status response status:', response.status);

        if (!response.ok) {
            const errorResult = await response.json();
            console.log('Error response:', errorResult);

            if (errorResult.errors) {
                const errorMessages = Object.values(errorResult.errors).flat();
                return {
                    success: false,
                    message: errorMessages.join('\n'),
                };
            }

            return {
                success: false,
                message: errorResult.message || 'Failed to check payment status.',
            };
        }

        const result = await response.json();
        console.log('Check Payment Status API response:', result);

        if (result.success === true || result.success === "true") {
            return {
                success: true,
                message: result.message || 'Payment status fetched successfully',
                data: result.data || result
            };
        }

        return {
            success: false,
            message: result.message || 'Failed to check payment status.',
        };
    } catch (error) {
        console.error('Check Payment Status error:', error);
        return {
            success: false,
            message: 'Network error. Please check your internet connection and try again.',
        };
    }
};