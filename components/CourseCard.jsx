import React from 'react';

import {
  View,
  Text,
  Pressable
} from 'react-native';

import { useRouter } from 'expo-router';

import Ionicons from '@expo/vector-icons/Ionicons';

import { colors, styles } from '../theme';

export default function CourseCard({ course }) {

  const router = useRouter();

  return (
    <Pressable
      style={styles.card}
      onPress={() =>
        router.push(`/ders/${course.id}`)
      }
    >

      <View style={styles.between}>

        <View style={styles.iconBox}>

          <Ionicons
            name={course.icon}
            size={27}
            color={colors.blue}
          />

        </View>

        <View
          style={{
            backgroundColor: colors.lightGreen,
            padding: 9,
            borderRadius: 8
          }}
        >

          <Text
            style={{
              color: colors.darkGreen,
              fontWeight: 'bold'
            }}
          >
            {course.day}
          </Text>

        </View>

      </View>

      <Text style={styles.cardTitle}>
        {course.name}
      </Text>

      <View style={styles.row}>

        <Ionicons
          name="time-outline"
          size={21}
          color={colors.blue}
        />

        <Text style={styles.text}>
          Saat: {course.time}
        </Text>

      </View>

      <View style={styles.row}>

        <Ionicons
          name="location-outline"
          size={21}
          color={colors.blue}
        />

        <Text style={styles.text}>
          {course.classroom}
        </Text>

      </View>

      <View style={styles.between}>

        <Text style={styles.smallText}>
          Ders Detaylarını Gör
        </Text>

        <Ionicons
          name="chevron-forward"
          size={22}
          color={colors.blue}
        />

      </View>

    </Pressable>
  );

}