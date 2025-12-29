import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import colors from '../theme/colors';

interface Props extends TextInputProps {
    label?: string;
}

const TextInputField: React.FC<Props> = ({ label, ...rest }) => {
    return (
        <View style={styles.container}>
            {label ? <Text style={styles.label}>{label}</Text> : null}
            <TextInput
                placeholderTextColor={colors.muted}
                style={styles.input}
                {...rest}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { marginBottom: 12 },
    label: {
        color: colors.text,
        fontSize: 13,
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        color: colors.white,
        fontSize: 14,
    },
});

export default TextInputField;
