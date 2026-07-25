import { useViewModel } from './hooks/use-view-model.ts';
import { Spinner } from '../../shared/ui/spinner';
import { Box, Button, Tab, Tabs } from '@mui/material';
import { getTypedValues } from '../../shared/lib/utils/object.ts';
import { MEDIA_TYPE } from '../../shared/types/media-types.ts';
import { getProps } from './helpers.ts';
import { TabPanel } from '../../shared/ui/tab-panel';
import { getPrettyText } from '../../shared/lib/utils/string.ts';
import { GridTable } from '../../widgets/grid-table';
import { PopupManager } from '../../widgets/popup-manager';

export const MediaPage = () => {
    const {
        mediaData,
        isLoading,
        activeTab,
        handleChangeTab,
        deleteMediaData,
        showCreatePopup,
        createMediaData,
        closePopup,
        showPopupType,
        selectedRow,
        handleAction,
        updateMediaData,
    } = useViewModel();

    return (
        <Box sx={{ width: '100%' }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={activeTab} onChange={handleChangeTab}>
                    {getTypedValues(MEDIA_TYPE).map((value) => (
                        <Tab
                            key={value}
                            value={value}
                            label={getPrettyText(value)}
                            {...getProps(value)}
                        />
                    ))}
                </Tabs>
            </Box>
            <Box sx={{ padding: '1rem' }}>
                <Button variant="contained" onClick={showCreatePopup}>
                    Add Record
                </Button>
            </Box>
            {getTypedValues(MEDIA_TYPE).map((value) => (
                <TabPanel key={value} activeTab={activeTab} currentTab={value}>
                    <GridTable rows={mediaData[value]} handleAction={handleAction} />
                </TabPanel>
            ))}
            {isLoading && <Spinner />}
            <PopupManager
                createMediaData={createMediaData}
                deleteMedia={deleteMediaData}
                showPopupType={showPopupType}
                handleClose={closePopup}
                selectedRow={selectedRow}
                updateMediaData={updateMediaData}
                activeTab={activeTab}
            />
        </Box>
    );
};
