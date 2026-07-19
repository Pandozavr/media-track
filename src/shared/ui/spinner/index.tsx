import SpinnerLogo from './spinner.svg?react';
import styles from './style.module.css';

export const Spinner = () => (
    <div className={styles.loading_overlay}>
        <SpinnerLogo />
    </div>
);
