import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Button, Icon, Modal, Typography, palette} from '@janiscommerce/ui-native';
import {VersionCheckTexts} from './texts';
import useUpdateAction, {UpdateResult} from './useUpdateAction';

interface BlockingScreenProps {
	blockingDate: string;
	texts: VersionCheckTexts;
	onUpdate: () => Promise<UpdateResult>;
}

const ICON_SIZE = 48;
// Distances of the Figma frame (Orders App, blocking screen): the content starts below the status bar
// and the button sits above the bottom navigation
const TOP_SPACING = 80;
const BUTTON_BOTTOM_SPACING = 97;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'space-between',
		paddingHorizontal: 32,
		paddingTop: TOP_SPACING,
		paddingBottom: BUTTON_BOTTOM_SPACING,
	},
	content: {
		alignItems: 'center',
	},
	iconCircle: {
		padding: 16,
		borderWidth: 2,
		borderRadius: 48,
		borderColor: palette.error.main,
	},
	title: {
		marginTop: 16,
		textAlign: 'center',
	},
	message: {
		marginTop: 24,
		textAlign: 'center',
	},
	feedback: {
		marginTop: 16,
		textAlign: 'center',
	},
});

const BlockingScreen = ({blockingDate, texts, onUpdate}: BlockingScreenProps) => {
	const {isUpdating, feedback, handleUpdate} = useUpdateAction(onUpdate, texts);

	return (
		<Modal visible fullScreen canClose={false}>
			<View style={styles.container}>
				<View style={styles.content}>
					<View style={styles.iconCircle}>
						<Icon name="lock" size={ICON_SIZE} color={palette.error.main} />
					</View>
					<Typography type="heading" size="large" style={styles.title}>
						{texts.blockingTitle}
					</Typography>
					<Typography type="body" size="large" style={styles.message}>
						{texts.blockingMessage(new Date(blockingDate))}
					</Typography>
					{!!feedback && <Typography style={styles.feedback}>{feedback}</Typography>}
				</View>
				<Button value={texts.blockingUpdateButton} isLoading={isUpdating} onPress={handleUpdate} />
			</View>
		</Modal>
	);
};

export default BlockingScreen;
