import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, Alert, Modal, Pressable } from 'react-native';
import ContactItem from './ContactItem';

export default function ContactList() {
    const [contacts, setContacts] = useState([
        { id: '1', name: 'Ing. Paulo César Galarza ', phone: '+34 600 111 111', favorite: false },
        { id: '2', name: 'Freddy Guaman', phone: '+34 600 222 222', favorite: true },
        { id: '3', name: 'Vicky  Leoro', phone: '+34 600 333 333', favorite: false },
    ]);
    const [query, setQuery] = useState('');

    const [modalVisible, setModalVisible] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formName, setFormName] = useState('');
    const [formPhone, setFormPhone] = useState('');
    const [onlyFavs, setOnlyFavs] = useState(false);

    const openAdd = () => {
        setEditingId(null);
        setFormName('');
        setFormPhone('');
        setModalVisible(true);
    };

    const addContact = () => {
        const nextId = (contacts.length + 1).toString();
        const newContact = {
            id: nextId,
            name: formName || `Nuevo Contacto ${nextId}`,
            phone: formPhone || '+34 600 000 000',
            favorite: false,
        };
        setContacts([newContact, ...contacts]);
        setModalVisible(false);
    };

    const openEdit = (id) => {
        const c = contacts.find(x => x.id === id);
        if (!c) return;
        setEditingId(id);
        setFormName(c.name);
        setFormPhone(c.phone);
        setModalVisible(true);
    };

    const saveEdit = () => {
        setContacts(contacts.map(c => c.id === editingId ? { ...c, name: formName, phone: formPhone } : c));
        setModalVisible(false);
    };

    const onDelete = (id) => {
        Alert.alert('Eliminar', '¿Eliminar este contacto?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Eliminar', style: 'destructive', onPress: () => setContacts(contacts.filter(c => c.id !== id)) }
        ]);
    };

    const onToggleFav = (id) => {
        setContacts(contacts.map(c => c.id === id ? { ...c, favorite: !c.favorite } : c));
    };

    const visible = contacts
        .filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
        .filter(c => onlyFavs ? c.favorite : true);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Lista de Contactos</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity style={[styles.addButton, { marginRight: 8 }]} onPress={openAdd}>
                        <Text style={styles.addButtonText}>Agregar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.filterButton} onPress={() => setOnlyFavs(!onlyFavs)}>
                        <Text style={styles.filterText}>{onlyFavs ? 'Todas' : 'Solo Favoritos'}</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <TextInput
                placeholder="Buscar contacto..."
                placeholderTextColor="#94a3b8"
                value={query}
                onChangeText={setQuery}
                style={styles.search}
            />

            {visible.length === 0 ? (
                <View style={styles.emptyBox}>
                    <Text style={styles.emptyText}>No hay contactos que coincidan.</Text>
                    <Text style={styles.hintText}>Pulsa "Agregar" para crear uno nuevo.</Text>
                </View>
            ) : (
                <FlatList
                    data={visible}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ContactItem id={item.id} name={item.name} phone={item.phone} favorite={item.favorite} onDelete={onDelete} onToggleFav={onToggleFav} onEdit={openEdit} />
                    )}
                    contentContainerStyle={{ paddingTop: 8 }}
                />
            )}

            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalWrap}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>{editingId ? 'Editar Contacto' : 'Agregar Contacto'}</Text>
                        <TextInput placeholder="Nombre" value={formName} onChangeText={setFormName} style={styles.modalInput} placeholderTextColor="#94a3b8" />
                        <TextInput placeholder="Teléfono" value={formPhone} onChangeText={setFormPhone} style={styles.modalInput} placeholderTextColor="#94a3b8" keyboardType="phone-pad" />

                        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8 }}>
                            <Pressable onPress={() => setModalVisible(false)} style={styles.modalBtnAlt}>
                                <Text style={styles.modalBtnAltText}>Cancelar</Text>
                            </Pressable>
                            <Pressable onPress={editingId ? saveEdit : addContact} style={styles.modalBtn}>
                                <Text style={styles.modalBtnText}>{editingId ? 'Guardar' : 'Agregar'}</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#ffb085',
    },
    addButton: {
        backgroundColor: '#ff8a45',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: '600',
    },
    search: {
        backgroundColor: '#071025',
        color: '#fff',
        padding: 10,
        borderRadius: 8,
        marginBottom: 10,
    },
    filterButton: {
        backgroundColor: '#0f1724',
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#213547',
    },
    filterText: {
        color: '#ffb085',
        fontWeight: '600',
    },
    emptyBox: {
        padding: 20,
        backgroundColor: '#071025',
        borderRadius: 8,
        alignItems: 'center',
    },
    emptyText: {
        color: '#cbd5e1',
        fontSize: 16,
        marginBottom: 4,
    },
    hintText: {
        color: '#94a3b8',
    },
    modalWrap: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(2,6,23,0.6)',
        padding: 20,
    },
    modalBox: {
        backgroundColor: '#071025',
        padding: 16,
        borderRadius: 12,
    },
    modalTitle: {
        color: '#ffb085',
        fontWeight: '700',
        marginBottom: 8,
    },
    modalInput: {
        backgroundColor: '#0b1220',
        color: '#fff',
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
    },
    modalBtn: {
        backgroundColor: '#ff8a45',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        marginLeft: 8,
    },
    modalBtnText: { color: '#fff', fontWeight: '700' },
    modalBtnAlt: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
    modalBtnAltText: { color: '#94a3b8' },
});
