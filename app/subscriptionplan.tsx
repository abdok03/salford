import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View
} from 'react-native';
import FloatingMenu from './components/FloatingMenu';

// تمكين LayoutAnimation على Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function SubscriptionPlans() {
  const router = useRouter();

  const plans = [
    { 
      name: 'Basic', 
      price: '$9.99', 
      shortDesc: 'Unlock essential courses\n and features.', 
    },
    { 
      name: 'Pro', 
      price: '$19.99', 
      shortDesc: 'Get Certificates And Online\n Access.', 
    },
    { 
      name: 'Premium', 
      price: '$29.99', 
      shortDesc: 'Exclusive Content And VIP \nSupport.', 
    },
  ] as const;

  type PlanName = typeof plans[number]['name'];
  const [expandedPlan, setExpandedPlan] = useState<PlanName | null>(null);

  const features = [
    'Access To All Courses',
    'Certification On Completion',
    'Offline Access',
    'Premium Support',
    'Access To Exclusive Content',
  ];

  const handlePress = (planName: PlanName) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedPlan(expandedPlan === planName ? null : planName);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={22} color="#000" />
        <Text style={styles.headerText}>Subscription Plans</Text>
        <Ionicons name="notifications-outline" size={22} color="#000" />
      </View>

      <Text style={styles.title}>Choose The Right Plan For{'\n'}Your Learning Journey.</Text>

      {plans.map((plan) => {
        const isExpanded = expandedPlan === plan.name;

        const CardContent = (
          <>
            <View style={styles.planHeaderRow}>
              <View>
                <Text style={[styles.planTitle, isExpanded ? { color: '#fff' } : null]}>
                  {plan.name} Plan
                </Text>
                <Text style={[styles.planShortDesc, isExpanded ? { color: '#fff' } : { color: '#888' }]}>
                  {plan.shortDesc}
                </Text>
              </View>
              <Text style={[styles.price, isExpanded ? { color: '#fff' } : { color: '#087e8bfa' }]}>
                {plan.price}{' '}
                <Text style={[styles.month, isExpanded ? { color: '#fff' } : null]}>Monthly</Text>
              </Text>
            </View>

            {isExpanded && (
              <>
                <Text style={[styles.planDesc, isExpanded ? { color: '#fff', marginBottom: 10 } : { marginBottom: 10 }]}>
                  {plan.shortDesc}
                </Text>

                {features.map((feat) => (
                  <View style={styles.featureRow} key={feat}>
                    <Ionicons name="checkmark-circle" size={18} color={isExpanded ? '#fff' : '#0055FF'} />
                    <Text style={[styles.featureText, isExpanded ? { color: '#fff' } : { color: '#0055FF' }]}>
                      {feat}
                    </Text>
                  </View>
                ))}

                <TouchableOpacity
                  style={styles.subscribeButton}
                  onPress={() => router.push('/payment')}
                >
                  <Text style={[styles.subscribeText, isExpanded ? { color: '#0055FF' } : { color: '#0055FF' }]}>
                    Subscribe Now
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </>
        );

        return (
          <TouchableOpacity
            key={plan.name}
            activeOpacity={0.9}
            onPress={() => handlePress(plan.name)}
            style={{ marginBottom: 20, borderRadius: 15, overflow: 'hidden' }}
          >
            {isExpanded ? (
              <LinearGradient
                colors={['#0055FF', '#00A1FF']} // تدرج لوني عند التوسيع
                style={styles.planCard}
              >
                {CardContent}
              </LinearGradient>
            ) : (
              <View style={styles.planCard}>
                {CardContent}
              </View>
            )}
          </TouchableOpacity>
        );
      })}
      <FloatingMenu />
      </View>
    </ScrollView>
    
    
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F8FC', paddingHorizontal: 20, paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerText: { fontSize: 17, fontWeight: '600' },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 30, color: '#1E1E1E' },
  planCard: { backgroundColor: '#fff', borderRadius: 15, padding: 20 },
  planHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  planTitle: { fontSize: 16, fontWeight: '700' },
  planShortDesc: { fontSize: 14, marginTop: 3 },
  price: { fontSize: 20, fontWeight: '800', marginVertical: 5 },
  month: { fontSize: 14, fontWeight: '400', color: '#888' },
  planDesc: { color: '#888', fontSize: 14, marginBottom: 10 },
  featureRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 3 },
  featureText: { marginLeft: 6, fontSize: 14 },
  subscribeButton: { backgroundColor: '#fff', borderRadius: 30, paddingVertical: 10, marginTop: 15, alignItems: 'center' },
  subscribeText: { fontWeight: '700' },
});
