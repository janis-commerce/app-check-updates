import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Button, Icon, Modal, Typography, palette} from '@janiscommerce/ui-native';
import {VersionCheckTexts} from './texts';
import useUpdateAction, {UpdateResult} from './useUpdateAction';

interface WarningPromptProps {
	blockingDate: string;
	texts: VersionCheckTexts;
	onUpdate: () => Promise<UpdateResult>;
	onClose: () => void;
}

const ICON_SIZE = 48;

const styles = StyleSheet.create({
	modal: {
		alignSelf: 'stretch',
		borderRadius: 24,
		padding: 24,
	},
	content: {
		alignSelf: 'stretch',
		alignItems: 'center',
	},
	title: {
		marginTop: 8,
		textAlign: 'center',
	},
	message: {
		marginTop: 16,
		marginBottom: 24,
		textAlign: 'center',
	},
	actions: {
		alignSelf: 'stretch',
	},
	laterButton: {
		marginTop: 8,
	},
	feedback: {
		marginTop: 16,
		textAlign: 'center',
	},
});

const WarningPrompt = ({blockingDate, texts, onUpdate, onClose}: WarningPromptProps) => {
	const {isUpdating, feedback, handleUpdate} = useUpdateAction(onUpdate, texts);
	const date = new Date(blockingDate);

	// Closing mid-download would not stop it: the installer would still open later, maybe in the
	// middle of a job, so the modal can't be closed until the update attempt ends
	return (
		<Modal
			visible
			canClose={!isUpdating}
			oncloseCallback={onClose}
			modalContainerStyle={styles.modal}>
			<View style={styles.content}>
				<Icon name="exclamation_triangle_bold" size={ICON_SIZE} color={palette.warning.main} />
				<Typography type="heading" size="small" style={styles.title}>
					{texts.warningTitle(date)}
				</Typography>
				<Typography type="body" size="large" style={styles.message}>
					{texts.warningMessage(date)}
				</Typography>
			</View>
			<View style={styles.actions}>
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
			</View>
		</Modal>
	);
};

export default WarningPrompt;
