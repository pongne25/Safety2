import { View, StyleSheet } from 'react-native';


interface Props {
  currentIndex: number;
}


export default function IndicateurPagination({
  currentIndex,
}: Props) {


  return (

    <View style={styles.container}>


      {[0, 1, 2].map((index) => (

        <View

          key={index}

          style={[

            styles.dot,

            currentIndex === index && styles.activeDot,

          ]}

        />

      ))}


    </View>

  );

}



const styles = StyleSheet.create({


  container: {

    flexDirection: 'row',

    justifyContent: 'center',

    alignItems: 'center',

    marginTop: 10,

    gap: 12,

  },



  /**
   * Diamant
   */
  dot: {

    width: 10,

    height: 10,

    backgroundColor: '#2B3652',

    transform: [
      {
        rotate: '45deg',
      },
    ],

  },



  /**
   * Diamant actif
   */
  activeDot: {

    width: 16,

    height: 16,

    backgroundColor: '#3D6BFF',

  },


});