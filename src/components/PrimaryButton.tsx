import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import colors from '../theme/colors';

interface Props {
    title: string;
    onPress: () => void;
    style?: ViewStyle;
    textStyle?: TextStyle;
    disabled?: boolean;
}

const PrimaryButton: React.FC<Props> = ({ title, onPress, style, textStyle, disabled }) => {
    return (
        <TouchableOpacity
            style={[styles.button, style, disabled && styles.disabled]}
            onPress={disabled ? undefined : onPress}
        >
            <Text style={[styles.text, textStyle, disabled && styles.disabledText]}>{title}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
    },
    text: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '600',
    },
    disabled: {
        backgroundColor: colors.muted,
        opacity: 0.6,
    },
    disabledText: {
        color: colors.text,
    },
});

export default PrimaryButton;
