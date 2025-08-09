import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../theme/appTheme';

export const HomeScreen = () => {
    return (
        <View style={styles.homeContainer}>
            <Text style={styles.homeText}>¡Bienvenido!</Text>
        </View>
    );
};
