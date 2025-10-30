import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function PaymentMethod() {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState<string>('Visa');
  const [modalVisible, setModalVisible] = useState(false);

  const paymentMethods = [
    { name: 'Visa', icon: <FontAwesome5 name="cc-visa" size={28} color="#1A1F71" /> },
    { name: 'PayPal', icon: <FontAwesome5 name="cc-paypal" size={28} color="#003087" /> },
    { name: '', icon: <FontAwesome5 name="google-pay" size={28} color="#000" /> },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Payment Method</Text>
        <Ionicons name="notifications-outline" size={22} color="#000" />
      </View>

      <Text style={styles.title}>Add Payment Method</Text>
      <Text style={styles.subTitle}>Provide Your Payment Method Details Below</Text>

      {/* Payment Type */}
      <Text style={styles.sectionLabel}>Payment Type</Text>
      <View style={styles.paymentTypes}>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.name}
            style={styles.paymentOption}
            onPress={() => setSelectedMethod(method.name)}
          >
            <View style={[styles.radioOuter, selectedMethod === method.name && styles.radioSelected]}>
              {selectedMethod === method.name && <View style={styles.radioInner} />}
            </View>
            {method.icon}
            <Text style={{ marginLeft: 5 }}>{method.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Inputs */}
      <View style={styles.inputContainer}>
        <Ionicons name="card-outline" size={18} color="#888" />
        <TextInput
          placeholder="Enter Card Number"
          placeholderTextColor="#000"
          style={[styles.input, { color: 'black' }]}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="person-outline" size={18} color="#888" />
        <TextInput
          placeholder="Enter Card Holder Name"
          placeholderTextColor="#000"
          style={[styles.input, { color: 'black' }]}
        />
      </View>

      <View style={styles.rowInputs}>
        <View style={[styles.smallInputBox, { flex: 0.65 }]}>
          <TextInput
            placeholder="Enter Expiry Date"
            placeholderTextColor="#000"
            style={[styles.input, { color: 'black' }]}
          />
        </View>
        <View style={[styles.smallInputBox, { flex: 0.3 }]}>
          <TextInput
            placeholder="CCV"
            placeholderTextColor="#000"
            style={[styles.input, { color: 'black' }]}
            keyboardType="numeric"
            secureTextEntry
          />
        </View>
      </View>

      {/* Gradient Button */}
      <TouchableOpacity style={{ borderRadius: 30, marginTop: 20 }} onPress={() => setModalVisible(true)}>
        <LinearGradient
          colors={['#087E8B', '#0B3954']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ paddingVertical: 12, alignItems: 'center', borderRadius: 30 }}
        >
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>
            Proceed to Payment
          </Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Modal */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <FontAwesome5 name="star" size={50} color="#FFD700" style={{ marginBottom: 15 }} />
            <Text style={styles.modalTitle}>Your subscription is successful!</Text>
            <Text style={styles.modalSubtitle}>Enjoy unlimited access.</Text>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setModalVisible(false)
                router.push('/course-details');
              }}
            >
              <Text style={styles.modalButtonText}>Go to Courses</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F8FC', paddingHorizontal: 20, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',paddingBottom:40 },
  headerText: { fontSize: 17, fontWeight: '600' },
  title: { fontSize: 18, fontWeight: '700', marginTop: 20 },
  subTitle: { color: '#888', fontSize: 14, marginBottom: 20,marginTop:20 },
  sectionLabel: { fontSize: 14, fontWeight: '600', marginBottom: 10 },
  paymentTypes: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25,marginTop:10 },
  paymentOption: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#888',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#0055FF' },
  radioSelected: { borderColor: '#0055FF' },
  inputContainer: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 25,
    height: 50,
  },
  input: { flex: 1, marginLeft: 10 },
  rowInputs: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  smallInputBox: { backgroundColor: '#fff', borderRadius: 12, height: 50, justifyContent: 'center', paddingHorizontal: 10 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
  },
  modalTitle: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  modalSubtitle: { fontSize: 14, color: '#555', textAlign: 'center', marginBottom: 20 },
  modalButton: {
    backgroundColor: '#0B3954',
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 30,
  },
  modalButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
