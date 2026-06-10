const notifications = [
    {
        title: 'Lab report ready',
        message: 'Your latest medical test report is available for review.',
        label: 'New'
    },
    {
        title: 'Appointment reminder',
        message: 'You have an appointment tomorrow at 10:00 AM.',
        label: 'Reminder'
    },
    {
        title: 'Insurance update needed',
        message: 'Please update your insurance details before your next visit.',
        label: 'Action'
    }
];

const listElement = document.getElementById('notificationList');
const refreshButton = document.getElementById('refreshButton');

function createNotificationItem(notification) {
    const item = document.createElement('li');
    item.className = 'notification-card';

    const content = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = notification.title;
    const message = document.createElement('p');
    message.textContent = notification.message;

    content.appendChild(title);
    content.appendChild(message);

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = notification.label;

    item.appendChild(content);
    item.appendChild(badge);

    return item;
}

function renderNotifications() {
    listElement.innerHTML = '';

    for (let i = 0; i < notifications.length; i += 1) {
        const notification = notifications[i];
        const item = createNotificationItem(notification);
        listElement.appendChild(item);
    }
}

function addNewNotification() {
    notifications.push({
        title: 'New health alert',
        message: 'You have a new health message waiting in your account.',
        label: 'Alert'
    });
}

function refreshNotifications() {
    addNewNotification();
    renderNotifications();
}

refreshButton.addEventListener('click', refreshNotifications);

renderNotifications();
