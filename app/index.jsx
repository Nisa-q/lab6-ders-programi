import React, { useState } from 'react';

import {
  View,
  Text,
  FlatList,
  Pressable
} from 'react-native';

import { useRouter } from 'expo-router';

import Ionicons from '@expo/vector-icons/Ionicons';

import CourseCard from '../components/CourseCard';

import { courses } from '../data/courses';

import { colors, styles } from '../theme';

const gunler = [
  'Tümü',
  'Pazartesi',
  'Salı',
  'Çarşamba',
  'Perşembe',
  'Cuma'
];

export default function DersProgrami() {

  const router = useRouter();

  // Kullanıcının seçtiği günü tutar
  const [aktifGun, setAktifGun] = useState('Tümü');

  // Tümü seçiliyse bütün dersleri gösterir
  // Diğer günlerde sadece o güne ait dersleri gösterir

  const filtreliDersler =
    aktifGun === 'Tümü'
      ? courses
      : courses.filter(
          (item) => item.day === aktifGun
        );

  return (
    <View style={styles.container}>

      <FlatList

        data={filtreliDersler}

        keyExtractor={(item) => item.id}

        contentContainerStyle={styles.content}

        ListHeaderComponent={

          <View>

            <View style={styles.header}>

              <Ionicons
                name="school-outline"
                size={42}
                color={colors.blue}
              />

              <Text style={styles.smallText}>
                ÖĞRENCİ BİLGİ SİSTEMİ
              </Text>

              <Text style={styles.title}>
                Haftalık Ders Programı
              </Text>

              <Text style={styles.subtitle}>
                Derslerinizi ve ders bilgilerinizi
                görüntüleyin.
              </Text>

            </View>

            <Text style={styles.sectionTitle}>
              Gün Seçiniz
            </Text>

            <View
              style={[
                styles.options,
                { marginBottom: 20 }
              ]}
            >

              {gunler.map((item) => (

                <Pressable
                  key={item}
                  onPress={() => setAktifGun(item)}
                  style={[
                    styles.option,
                    aktifGun === item &&
                      styles.selectedOption
                  ]}
                >

                  <Text style={styles.optionText}>
                    {item}
                  </Text>

                </Pressable>

              ))}

            </View>

            <View style={styles.between}>

              <Text style={styles.sectionTitle}>
                Dersler
              </Text>

              <Text style={styles.smallText}>
                {filtreliDersler.length} ders
              </Text>

            </View>

          </View>

        }

        renderItem={({ item }) => (

          <CourseCard course={item} />

        )}

        ListEmptyComponent={

          <View style={styles.empty}>

            <Ionicons
              name="calendar-outline"
              size={45}
              color={colors.pink}
            />

            <Text style={styles.cardTitle}>
              Ders Bulunamadı
            </Text>

            <Text style={styles.text}>
              Seçilen günde dersiniz bulunmamaktadır.
            </Text>

          </View>

        }

        ListFooterComponent={

          <Pressable
            style={styles.yellowButton}
            onPress={() => router.push('/ders/999')}
          >

            <Text style={styles.yellowButtonText}>
              Hatalı Ders ID Testi
            </Text>

          </Pressable>

        }

      />

    </View>
  );

}