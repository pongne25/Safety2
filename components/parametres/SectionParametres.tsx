import React from 'react';

import {
 View,
 Text,
 StyleSheet,
} from 'react-native';


interface Props {

 title:string;

 children:React.ReactNode;

}


export default function SectionParametre({

 title,

 children

}:Props){


 return(

  <View style={styles.wrapper}>


   <Text style={styles.title}>

    {title}

   </Text>



   <View style={styles.box}>

    {children}

   </View>


  </View>

 );


}






const styles=StyleSheet.create({

 wrapper:{


  marginBottom:20,


 },


 title:{


  color:'#8998BB',

  fontSize:12,

  fontWeight:'700',

  marginBottom:10,

  letterSpacing:1,


 },


 box:{


  backgroundColor:'#10203f',

  borderRadius:18,


 },


});