import React from 'react';
import {StyleSheet} from 'react-native';
import {Button, Typography} from '@janiscommerce/ui-native';
import {VersionCheckTexts} from './texts';

interface PromptActionsProps {
	texts: VersionCheckTexts;
	isUpdating: boolean;
	feedback?: string;
	onUpdate: () => void;
	onClose: () => void;
}

const styles = StyleSheet.create({
	laterButton: {
		marginTop: 8,
	},
	feedback: {
		marginTop: 16,
		textAlign: 'center',
	},
});

// A fragment and not a View: inside the bottom sheet, wrapping its content collapses the dynamic sizing
const PromptActions = ({texts, isUpdating, feedback, onUpdate, onClose}: PromptActionsProps) => (
	<>
		<Button value={texts.updateButton} isLoading={isUpdating} onPress={onUpdate} />
		<Button
			value={texts.laterButton}
			type="secondary"
			variant="text"
			style={styles.laterButton}
			disabled={isUpdating}
			onPress={onClose}
		/>
		{!!feedback && <Typography style={styles.feedback}>{feedback}</Typography>}
	</>
);

export default PromptActions;
