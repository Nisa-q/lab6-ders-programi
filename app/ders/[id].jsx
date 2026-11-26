import React from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable
} from 'react-native';

import {
  useRouter,
  useLocalSearchParams
} from 'expo-router';

import Ionicons from '@expo/vector-icons/Ionicons';

import { courses } from '../../data/courses';

import { colors, styles } from '../../theme';

export default function DersDetayi() {

  const router = useRouter();

  // Kullanıcının seçtiği dersin numarasını alır
  const { id } = useLocalSearchParams();

  // Bu numaraya sahip dersi bulur
  const course = courses.find(
    (item) => item.id === id
  );

  const geriDon = () => {

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }

  };

  // Ders bulunamazsa uygulama kapanmaz
  // Kullanıcıya bilgi mesajı gösterilir

  if (!course) {

    return (
      <View style={[styles.container, styles.content]}>

        <View style={styles.empty}>

          <Ionicons
            name="alert-circle-outline"
            size={48}
            color={colors.pink}
          />

          <Text style={styles.title}>
            Ders Bulunamadı
          </Text>

          <Text style={styles.text}>
            {id} numaralı ders mevcut değildir.
          </Text>

        </View>

        <Pressable
          style={styles.button}
          onPress={geriDon}
        >

          <Text style={styles.buttonText}>
            Ders Listesine Dön
          </Text>

        </Pressable>

      </View>
    );

  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >

      <View style={styles.header}>

        <Ionicons
          name={course.icon}
          size={55}
          color={colors.blue}
        />

        <Text style={styles.smallText}>
          DERS KODU: {course.id}
        </Text>

        <Text style={styles.title}>
          {course.name}
        </Text>

      </View>

      <View style={styles.detailBox}>

        <Text style={styles.sectionTitle}>
          Ders Bilgileri
        </Text>

        <Text style={styles.label}>
          Ders Kodu
        </Text>

        <Text style={styles.text}>
          {course.id}
        </Text>

        <Text style={styles.label}>
          Ders Adı
        </Text>

        <Text style={styles.text}>
          {course.name}
        </Text>

        <Text style={styles.label}>
          Gün
        </Text>

        <View style={styles.row}>

          <Ionicons
            name="calendar-outline"
            size={22}
            color={colors.blue}
          />

          <Text style={styles.text}>
            {course.day}
          </Text>

        </View>

        <Text style={styles.label}>
          Saat
        </Text>

        <View style={styles.row}>

          <Ionicons
            name="time-outline"
            size={22}
            color={colors.blue}
          />

          <Text style={styles.text}>
            {course.time}
          </Text>

        </View>

        <Text style={styles.label}>
          Sınıf
        </Text>

        <View style={styles.row}>

          <Ionicons
            name="location-outline"
            size={22}
            color={colors.blue}
          />

          <Text style={styles.text}>
            {course.classroom}
          </Text>

        </View>

        <Text style={styles.label}>
          Öğretim Elemanı
        </Text>

        <View style={styles.row}>

          <Ionicons
            name="person-outline"
            size={22}
            color={colors.blue}
          />

          <Text style={styles.text}>
            {course.instructor}
          </Text>

        </View>

      </View>

      <Pressable
        style={styles.button}
        onPress={geriDon}
      >

        <Text style={styles.buttonText}>
          Ders Listesine Dön
        </Text>

      </Pressable>

    </ScrollView>
  );

}