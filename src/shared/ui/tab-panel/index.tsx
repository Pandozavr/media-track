import { Box } from '@mui/material';
import type { ReactNode } from 'react';

type TTabPanelProps = {
    activeTab: string;
    currentTab: string;
    children: ReactNode;
};

export const TabPanel = ({ currentTab, activeTab, children }: TTabPanelProps) => (
    <div
        role="tabpanel"
        hidden={activeTab !== currentTab}
        id={`simple-tabpanel-${currentTab}`}
        aria-labelledby={`simple-tab-${currentTab}`}
    >
        {activeTab === currentTab && <Box sx={{ p: '0 1rem' }}>{children}</Box>}
    </div>
);
