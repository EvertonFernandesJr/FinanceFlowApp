import { StyleSheet } from "react-native";

export const  mainStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  header: {
    height: '40%',
    borderColor: '#6ee7b7',
    borderBottomWidth: 1,
    borderTopWidth: 1,
    paddingBottom: 8,
    borderStyle: 'solid',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '',
    marginTop: '10%'
  },
  form: {
    marginBottom: 10,
  },
  bottom: {
    flexDirection: 'row',
    width: '80%',
    marginTop: 'auto',
    marginBottom: 20,
    justifyContent: 'space-between',
    alignSelf: 'center',
    gap: 20,
  },
});