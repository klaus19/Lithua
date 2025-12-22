import React from "react";
import {View,Text,StyleSheet,StatusBar} from 'react-native';
import { SafeAreaView} from "react-native-safe-area-context";

function CenteredHeader(){

    return(
        <>
           {/* Native iOS Status Bar */}
           <StatusBar barStyle="dark-content" backgroundColor="transparent"/>

           <SafeAreaView edges={['top']} style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.flag}>🇱🇹</Text>
                <Text style={styles.title}>Labas</Text>
            </View>
           </SafeAreaView>
        
        </>
    )
}

const styles = StyleSheet.create({
    safeArea:{
         backgroundColor: '#FFFFFF',
    },
    container: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // ⭐ CENTERED
    gap: 8,
  },

  flag:{
    fontSize: 22,
  },
  title:{
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    letterSpacing: 0.3,
  },

});

export default CenteredHeader;