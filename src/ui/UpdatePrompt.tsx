import React from 'react';
import {StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Button, SwipeUp, SwipeUpView, Typography} from '@janiscommerce/ui-native';
import {VersionCheckTexts} from './texts';
import useUpdateAction, {UpdateResult} from './useUpdateAction';

interface UpdatePromptProps {
	title: string;
	message: string;
	texts: VersionCheckTexts;
	onUpdate: () => Promise<UpdateResult>;
	onClose: () => void;
}

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 16,
		paddingTop: 16,
		paddingBottom: 16,
	},
	text: {
		textAlign: 'center',
	},
	message: {
		marginTop: 16,
		marginBottom: 23,
	},
	laterButton: {
		marginTop: 8,
	},
	feedback: {
		marginTop: 16,
		textAlign: 'center',
	},
});

const UpdatePrompt = ({title, message, texts, onUpdate, onClose}: UpdatePromptProps) => {
	const {isUpdating, feedback, handleUpdate} = useUpdateAction(onUpdate, texts);

	// Closing mid-download would not stop it: the installer would still open later, maybe in the
	// middle of a job, so the sheet can't be swiped away until the update attempt ends
	return (
		<SwipeUp
			snapPoints={[]}
			enableDynamicSizing
			enablePanDownToClose={!isUpdating}
			onClose={onClose}>
			<SwipeUpView style={styles.container}>
				<Typography type="title" size="large" style={styles.text}>
					{title}
				</Typography>
				<Typography type="body" size="large" style={[styles.text, styles.message]}>
					{message}
				</Typography>
				<Button value={texts.updateButton} isLoading={isUpdating} onPress={handleUpdate} />
				<Button
					value={texts.laterButton}
					type="secondary"
					variant="text"
					style={styles.laterButton}
					disabled={isUpdating}
					onPress={onClose}
				/>
				{!!feedback && <Typography style={styles.feedback}>{feedback}</Typography>}
				{/* A spacer and not a wrapper: wrapping the content collapses the dynamic sizing of the sheet.
				    SafeAreaView reads the inset natively, since the sheet is drawn outside the app's SafeAreaProvider */}
				<SafeAreaView edges={['bottom']} />
			</SwipeUpView>
		</SwipeUp>
	);
};

export default UpdatePrompt;
