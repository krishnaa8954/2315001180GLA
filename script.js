function App() {
    const [notifications, setNotifications] = React.useState([
        { title: 'Lab report ready', message: 'Your latest medical test report is available for review.', label: 'New' },
        { title: 'Appointment reminder', message: 'You have an appointment tomorrow at 10:00 AM.', label: 'Reminder' },
        { title: 'Insurance update needed', message: 'Please update your insurance details before your next visit.', label: 'Action' }
    ]);

    function addNotification() {
        const newNotification = {
            title: 'New health alert',
            message: 'You have a new health message waiting in your account.',
            label: 'Alert'
        };
        setNotifications([...notifications, newNotification]);
    }

    return (
        <main className="page">
            <header className="hero">
                <h1>Medical Notification App</h1>
                <p>This is a simple React app for beginners.</p>
            </header>

            <section className="notifications">
                <div className="section-header">
                    <h2>Latest notifications</h2>
                    <button onClick={addNotification}>Add notification</button>
                </div>

                <ul className="notification-list">
                    {notifications.map((notification, index) => (
                        <li key={index} className="notification-card">
                            <div>
                                <strong>{notification.title}</strong>
                                <p>{notification.message}</p>
                            </div>
                            <span className="badge">{notification.label}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
