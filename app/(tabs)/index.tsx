/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import {Button, SafeAreaView, StyleSheet, Text} from 'react-native';
import {
    SafeAreaProvider} from 'react-native-safe-area-context';
import {useEffect, useState} from "react";
import * as Contacts from 'expo-contacts';
import {Contact} from "expo-contacts";
function App() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    useEffect(() => {

    }, []);
    const loadContacts =  () => {
            Contacts.requestPermissionsAsync().then( response=>{
                if (response.granted) {
                    console.log("Granted!");
                    Contacts.getContactsAsync({
                        fields: [Contacts.Fields.Emails],
                    }).then(data=>{
                        if (data) {
                            console.log(data);
                            setContacts([...data.data]);
                        }
                    });


                }
                });

    }

    return (<SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <Text>Try permissions</Text>
                <Button title={"give permission to use contacts"} onPress={()=> loadContacts()} />
                <Text>Number of contacts available in app {contacts.length}</Text>
                {contacts.map((contact,i) =>{
                    return <Text key={i}>{contact.name}</Text>
                })}
            </SafeAreaView>
        </SafeAreaProvider>
    )
    // const isDarkMode = useColorScheme() === 'dark';
    //
    // return (
    //   <SafeAreaProvider>
    //     <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
    //     <AppContent />
    //   </SafeAreaProvider>
    // );
}
//
// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();
//
//   return (
//     <View style={styles.container}>
//       <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       />
//     </View>
//   );
// }

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default App;
