import { DrawerContentComponentProps, DrawerContentScrollView } from '@react-navigation/drawer';
import React, { useState } from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface CustomDrawerProps extends DrawerContentComponentProps {}

const CustomDrawer: React.FC<CustomDrawerProps> = (props) => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleLogout = async () => {
    // Clear user data and navigate to auth
    setModalVisible(false);
    props.navigation.reset({
      index: 0,
      routes: [{ name: 'index' }],
    });
  };

  const navigateToScreen = (screenName: string) => {
    props.navigation.navigate(screenName);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('@/assets/Annie.png')}
          style={styles.avatar}
        />
        <Text style={styles.userName}>Anita Ojieh</Text>
      </View>

      <DrawerContentScrollView {...props} style={styles.scrollView}>
        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigateToScreen('dashboard')}
          >
            <Image source={require('@/assets/prof.png')} style={styles.icon} />
            <Text style={styles.menuText}>Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigateToScreen('portfolio')}
          >
            <Image source={require('@/assets/portf.png')} style={styles.icon} />
            <Text style={styles.menuText}>Portfolio</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigateToScreen('payment')}
          >
            <Image source={require('@/assets/pay.png')} style={styles.icon} />
            <Text style={styles.menuText}>Payment</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Image source={require('@/assets/invest.png')} style={styles.icon} />
            <Text style={styles.menuText}>Investment</Text>
            <View style={styles.comingSoonBadge}>
              <Text style={styles.comingSoonText}>Coming Soon</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Image source={require('@/assets/insure.png')} style={styles.icon} />
            <Text style={styles.menuText}>Insurance</Text>
            <View style={styles.comingSoonBadge}>
              <Text style={styles.comingSoonText}>Coming Soon</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigateToScreen('budgeting')}
          >
            <Image source={require('@/assets/budge.png')} style={styles.icon} />
            <Text style={styles.menuText}>Budgeting</Text>
          </TouchableOpacity>
        </View>
      </DrawerContentScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => setModalVisible(true)}
        >
          <Image source={require('@/assets/logout.png')} style={styles.icon} />
          <Text style={styles.menuText}>Log Out</Text>
        </TouchableOpacity>
      </View>

      <Modal
        animationType="slide"
        visible={modalVisible}
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Are you sure you want to LOG OUT?</Text>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleLogout}
              >
                <Text style={styles.confirmText}>Confirm</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>No, Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6905c0',
  },
  header: {
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
  },
  userName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  menuContainer: {
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  icon: {
    width: 30,
    height: 30,
  },
  menuText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '400',
    marginLeft: 15,
  },
  comingSoonBadge: {
    marginLeft: 'auto',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#fff',
  },
  comingSoonText: {
    color: '#fff',
    fontSize: 12,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    width: 300,
    alignItems: 'center',
  },
  modalTitle: {
    color: '#3D0072',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 25,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  confirmButton: {
    backgroundColor: '#FCE4EB',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 25,
  },
  confirmText: {
    color: 'red',
    fontSize: 15,
    fontWeight: '500',
  },
  cancelButton: {
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '500',
  },
});

export default CustomDrawer;

