import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Daftar konversi. Mirip list of dict di Python.
// Untuk menambah konversi baru, cukup tambah satu baris di sini.
const KONVERSI = [
  { id: 'km-mil', label: 'Km ke Mil', satuanAsal: 'km', satuanHasil: 'mil', hitung: (x) => x * 0.621371, hitungBalik: (x) => x / 0.621371 },
  { id: 'kg-lb', label: 'Kg ke Pon', satuanAsal: 'kg', satuanHasil: 'lb', hitung: (x) => x * 2.20462, hitungBalik: (x) => x / 2.20462 },
  { id: 'm-ft', label: 'Meter ke Kaki', satuanAsal: 'm', satuanHasil: 'ft', hitung: (x) => x * 3.28084, hitungBalik: (x) => x / 3.28084 },
  { id: 'l-gal', label: 'Liter ke Galon', satuanAsal: 'L', satuanHasil: 'gal', hitung: (x) => x * 0.264172, hitungBalik: (x) => x / 0.264172 },
  { id: 'c-f', label: '°C ke °F', satuanAsal: '°C', satuanHasil: '°F', hitung: (x) => (x * 9) / 5 + 32, hitungBalik: (x) => ((x - 32) * 5) / 9 },
];

// Komponen = fungsi yang mengembalikan tampilan (JSX).
export default function App() {
  // useState: variabel yang kalau berubah, layar otomatis digambar ulang.
  // [nilai, fungsiUbahNilai] = useState(nilaiAwal)
  const [angka, setAngka] = useState('');
  const [pilihan, setPilihan] = useState(KONVERSI[0]);
  const [dibalik, setDibalik] = useState(false);
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 3200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 3200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );

    pulseLoop.start();
    floatLoop.start();

    return () => {
      pulseLoop.stop();
      floatLoop.stop();
    };
  }, [floatAnim, pulseAnim]);

  // Ubah teks input menjadi angka. Koma (format Indonesia) diganti titik.
  const nilai = parseFloat(angka.replace(',', '.'));
  const inputKosong = angka.trim() === '';
  const inputTidakValid = !inputKosong && isNaN(nilai);
  const fungsiHitung = dibalik ? pilihan.hitungBalik : pilihan.hitung;
  const satuanInput = dibalik ? pilihan.satuanHasil : pilihan.satuanAsal;
  const satuanOutput = dibalik ? pilihan.satuanAsal : pilihan.satuanHasil;
  const hasil = inputTidakValid || inputKosong ? '' : fungsiHitung(nilai).toFixed(2);
  const glowOpacity = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 0.6],
  });
  const titleScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.04],
  });
  const mistY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -14],
  });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View pointerEvents="none" style={styles.bgLayer}>
        <Animated.View style={[styles.glowOrb, { opacity: glowOpacity, transform: [{ scale: titleScale }] }]} />
        <View style={styles.ringOne} />
        <View style={styles.ringTwo} />
        <Animated.View style={[styles.mist, { transform: [{ translateY: mistY }] }]} />
      </View>

      <View style={styles.panel}>
        <View style={styles.bloodLine} />
        <Animated.Text style={[styles.judul, { transform: [{ scale: titleScale }] }]}>Konverter Satuan</Animated.Text>
        <Text style={styles.subjudul}>Crimson Night Edition</Text>

        {/* Tombol pilihan konversi */}
        <View style={styles.baris}>
          {KONVERSI.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.tombol, pilihan.id === item.id && styles.tombolAktif]}
              onPress={() => setPilihan(item)}
            >
              <Text style={[styles.teksTombol, pilihan.id === item.id && styles.teksTombolAktif]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.tombolTukar} onPress={() => setDibalik((prev) => !prev)}>
          <Text style={styles.teksTukar}>Tukar arah: {dibalik ? `${pilihan.satuanHasil} -> ${pilihan.satuanAsal}` : `${pilihan.satuanAsal} -> ${pilihan.satuanHasil}`}</Text>
        </TouchableOpacity>

        {/* Input angka */}
        <Text style={styles.label}>Masukkan angka ({satuanInput})</Text>
        <TextInput
          style={styles.input}
          value={angka}
          onChangeText={setAngka}
          keyboardType="numeric"
          placeholder="Contoh: 10"
          placeholderTextColor="#8E8E8E"
        />
        {inputTidakValid && <Text style={styles.warning}>Input harus berupa angka.</Text>}

        {/* Hasil */}
        <View style={styles.kotakHasil}>
          <Text style={styles.label}>Hasil</Text>
          <Text style={styles.hasil}>
            {hasil === '' ? '-' : `${hasil} ${satuanOutput}`}
          </Text>
        </View>

        <TouchableOpacity style={styles.tombolReset} onPress={() => setAngka('')}>
          <Text style={styles.teksReset}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// StyleSheet = pengganti CSS. Penataan memakai flexbox.
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#070707', padding: 20, paddingTop: 64 },
  bgLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  glowOrb: {
    position: 'absolute',
    top: -110,
    left: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#8D0F18',
  },
  ringOne: {
    position: 'absolute',
    right: -40,
    top: 100,
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: '#4A0A0F',
  },
  ringTwo: {
    position: 'absolute',
    right: -20,
    top: 120,
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: '#2B0508',
  },
  mist: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 80,
    height: 72,
    borderRadius: 20,
    backgroundColor: 'rgba(125, 18, 30, 0.14)',
  },
  panel: {
    flex: 1,
    backgroundColor: 'rgba(15, 15, 15, 0.78)',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#2A070A',
  },
  bloodLine: {
    height: 5,
    width: 84,
    borderRadius: 999,
    backgroundColor: '#B31217',
    marginBottom: 12,
  },
  judul: { fontSize: 34, fontWeight: '800', letterSpacing: 0.5, marginBottom: 4, color: '#F5F5F5' },
  subjudul: { color: '#C98989', marginBottom: 20, letterSpacing: 1.1, textTransform: 'uppercase', fontSize: 11 },
  baris: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  tombol: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1, borderColor: '#5E1212', backgroundColor: '#151515' },
  tombolAktif: { backgroundColor: '#B31217', borderColor: '#E33036' },
  teksTombol: { color: '#F1D9D9', fontWeight: '600', fontSize: 14 },
  teksTombolAktif: { color: '#FFFFFF' },
  tombolTukar: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#2A0002',
    borderWidth: 1,
    borderColor: '#B31217',
  },
  teksTukar: { color: '#FFB7B7', fontWeight: '700', fontSize: 13 },
  label: { fontSize: 15, color: '#E7BDBD', marginBottom: 6, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#B31217',
    borderRadius: 10,
    color: '#FFFFFF',
    backgroundColor: '#121212',
    padding: 14,
    fontSize: 22,
    marginBottom: 10,
  },
  warning: { color: '#FF6B6B', fontWeight: '700', marginBottom: 14 },
  kotakHasil: {
    backgroundColor: '#101010',
    borderRadius: 10,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#5B0A0E',
  },
  hasil: { fontSize: 36, fontWeight: '800', color: '#FF3B3B', letterSpacing: 0.5 },
  tombolReset: { alignSelf: 'flex-start', padding: 10 },
  teksReset: { color: '#FF7B7B', fontWeight: '700', fontSize: 15 },
});