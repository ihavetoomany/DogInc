import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import {
  Appbar,
  Button,
  Card,
  TextInput,
  Dialog,
  Portal,
  Snackbar,
  List,
  FAB,
  Text,
  Divider,
  Chip,
} from 'react-native-paper';
import { useAppTheme } from '@/theme/useAppTheme';

/**
 * Paper Examples Component
 * Demonstrates all major React Native Paper components
 */
export const PaperExamples: React.FC = () => {
  const theme = useAppTheme();
  const [dialogVisible, setDialogVisible] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [textInputValue, setTextInputValue] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Paper Components" />
        <Appbar.Action icon="cog" onPress={() => console.log('Settings')} />
      </Appbar.Header>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text variant="headlineMedium" style={styles.sectionTitle}>
          Buttons
        </Text>
        <View style={styles.row}>
          <Button mode="contained" onPress={() => console.log('Contained')}>
            Contained
          </Button>
          <Button mode="outlined" onPress={() => console.log('Outlined')}>
            Outlined
          </Button>
          <Button mode="text" onPress={() => console.log('Text')}>
            Text
          </Button>
        </View>

        <Divider style={styles.divider} />

        <Text variant="headlineMedium" style={styles.sectionTitle}>
          Cards
        </Text>
        <Card style={styles.card}>
          <Card.Cover
            source={{ uri: 'https://picsum.photos/700' }}
            style={styles.cardCover}
          />
          <Card.Title title="Card Title" subtitle="Card Subtitle" />
          <Card.Content>
            <Text variant="bodyMedium">
              This is a Material Design 3 card with an image cover, title, and content.
            </Text>
          </Card.Content>
          <Card.Actions>
            <Button>Cancel</Button>
            <Button mode="contained">OK</Button>
          </Card.Actions>
        </Card>

        <Divider style={styles.divider} />

        <Text variant="headlineMedium" style={styles.sectionTitle}>
          Text Input
        </Text>
        <TextInput
          label="Email"
          value={textInputValue}
          onChangeText={setTextInputValue}
          mode="outlined"
          keyboardType="email-address"
          left={<TextInput.Icon icon="email" />}
          style={styles.textInput}
        />

        <Divider style={styles.divider} />

        <Text variant="headlineMedium" style={styles.sectionTitle}>
          Chips
        </Text>
        <View style={styles.row}>
          <Chip icon="star" onPress={() => console.log('Chip 1')}>
            Chip 1
          </Chip>
          <Chip
            icon="heart"
            mode="outlined"
            selected
            onPress={() => console.log('Chip 2')}
          >
            Selected
          </Chip>
        </View>

        <Divider style={styles.divider} />

        <Text variant="headlineMedium" style={styles.sectionTitle}>
          Dialog & Snackbar
        </Text>
        <View style={styles.row}>
          <Button mode="contained" onPress={() => setDialogVisible(true)}>
            Show Dialog
          </Button>
          <Button mode="outlined" onPress={() => setSnackbarVisible(true)}>
            Show Snackbar
          </Button>
        </View>

        <Divider style={styles.divider} />

        <Text variant="headlineMedium" style={styles.sectionTitle}>
          Lists
        </Text>
        <List.Section>
          <List.Accordion
            title="Accordion 1"
            left={(props) => <List.Icon {...props} icon="folder" />}
            expanded={expandedId === '1'}
            onPress={() => setExpandedId(expandedId === '1' ? null : '1')}
          >
            <List.Item title="Item 1" left={(props) => <List.Icon {...props} icon="file" />} />
            <List.Item title="Item 2" left={(props) => <List.Icon {...props} icon="file" />} />
          </List.Accordion>

          <List.Accordion
            title="Accordion 2"
            left={(props) => <List.Icon {...props} icon="folder" />}
            expanded={expandedId === '2'}
            onPress={() => setExpandedId(expandedId === '2' ? null : '2')}
          >
            <List.Item title="Item 3" left={(props) => <List.Icon {...props} icon="file" />} />
            <List.Item title="Item 4" left={(props) => <List.Icon {...props} icon="file" />} />
          </List.Accordion>
        </List.Section>
      </ScrollView>

      {/* FAB positioned at bottom-right */}
      <FAB icon="plus" style={styles.fab} onPress={() => console.log('FAB pressed')} />

      {/* Dialog */}
      <Portal>
        <Dialog visible={dialogVisible} onDismiss={() => setDialogVisible(false)}>
          <Dialog.Icon icon="alert" />
          <Dialog.Title>Dialog Title</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">This is a Material Design 3 dialog.</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDialogVisible(false)}>Cancel</Button>
            <Button onPress={() => setDialogVisible(false)}>OK</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      {/* Snackbar */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'Undo',
          onPress: () => console.log('Undo'),
        }}
      >
        This is a snackbar message
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  divider: {
    marginVertical: 24,
  },
  card: {
    marginBottom: 16,
  },
  cardCover: {
    height: 200,
  },
  textInput: {
    marginBottom: 16,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});
