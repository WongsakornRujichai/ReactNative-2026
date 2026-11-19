import { View } from 'react-native';

export default function Ex06() {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    }}>

      <View style={{ flexDirection: 'column' }}>

        <View style={{
          backgroundColor: '#50E3C2',
          width: 65,
          height: 65
        }} />

        <View style={{
          backgroundColor: '#4A90E2',
          width: 65,
          height: 65
        }} />

        <View style={{
          backgroundColor: '#9013FE',
          width: 65,
          height: 65
        }} />

      </View>

    </View>
  );
}