export interface VersionCheckTexts {
	warningTitle: (blockingDate: Date) => string;
	warningMessage: (blockingDate: Date) => string;
	blockingTitle: string;
	blockingMessage: (blockingDate: Date) => string;
	updateAvailableTitle: string;
	updateAvailableMessage: string;
	updateButton: string;
	blockingUpdateButton: string;
	laterButton: string;
	updateUnavailable: string;
	updateFailed: string;
}
