import styles from "./Dashboard.module.css";
import Welcome from "./components/Welcome/Welcome";
import Calendar from "./components/Calendar/Calendar";
import StreakSection from "./components/StreakSection/StreakSection";
import NocusAISection from "./components/NocusAISection/NocusAISection";

function Dashboard() {
    return (
        <div className={styles.dashboard}>

            <div className={styles.mainColumn}>
                <section className={styles.card}>
                    <Welcome />
                </section>

                <section className={styles.card}>
                    <NocusAISection />
                </section>
            </div>

            <div className={styles.sideColumn}>
                <section className={styles.card}>
                    <StreakSection />
                </section>

                <section className={styles.card}>
                    <Calendar />
                </section>
            </div>

        </div>
    );
}

export default Dashboard;