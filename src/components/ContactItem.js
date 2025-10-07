import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function ContactItem({ id, name, phone, onDelete, onToggleFav, favorite, onEdit }) {
    const handleCall = () => {
        Alert.alert('Llamando', `${name} — ${phone}`);
    };

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onLongPress={handleCall}
            style={[styles.container, favorite && styles.favoriteBg]}
        >
            <View style={styles.avatar} />
            <View style={styles.info}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.phone}>{phone}</Text>
            </View>

            <View style={styles.actions}>
                <TouchableOpacity onPress={handleCall} style={styles.iconBtn} accessibilityLabel={`Llamar a ${name}`}>
                    <MaterialIcons name="call" size={20} color="#ff8a45" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onToggleFav(id)} style={styles.iconBtn} accessibilityLabel={`Marcar favorito ${name}`}>
                    <MaterialIcons name={favorite ? 'star' : 'star-border'} size={20} color={favorite ? '#ffd166' : '#94a3b8'} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onEdit && onEdit(id)} style={styles.iconBtn} accessibilityLabel={`Editar ${name}`}>
                    <MaterialIcons name="edit" size={20} color="#60a5fa" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onDelete(id)} style={styles.iconBtn} accessibilityLabel={`Eliminar ${name}`}>
                    <MaterialIcons name="delete" size={20} color="#ef4444" />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        backgroundColor: '#071025',
        borderRadius: 8,
        marginBottom: 8,
    },
    favoriteBg: {
        backgroundColor: '#102235',
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#ff8a45',
        marginRight: 12,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
    phone: {
        fontSize: 13,
        color: '#94a3b8',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBtn: {
        marginLeft: 8,
        padding: 6,
    },
});
