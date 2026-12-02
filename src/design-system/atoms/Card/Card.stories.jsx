import Card from './Card.jsx';

export default {
    title: 'Design System/Atoms/Card',
    component: Card,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['default', 'subtle', 'danger'],
        },
        padding: {
            control: 'select',
            options: ['none', 'sm', 'md', 'lg'],
        },
    },
};

export const Default = {
    args: {
        variant: 'default',
        padding: 'md',
        children: 'Базова картка інтерфейсу',
    },
};

export const Subtle = {
    args: {
        variant: 'subtle',
        padding: 'sm',
        children: 'Вкладений контейнер (наприклад, для аудіоплеєра)',
    },
};

export const Danger = {
    args: {
        variant: 'danger',
        padding: 'md',
        children: 'Картка стану помилки',
    },
};
