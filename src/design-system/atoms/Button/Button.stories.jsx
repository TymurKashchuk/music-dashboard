import Button from './Button.jsx';
import { HeartIcon } from '../../../assets/icons.jsx';

export default {
    title: 'Design System/Atoms/Button',
    component: Button,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'danger', 'ghost'],
        },
        size: {
            control: 'select',
            options: ['sm', 'md'],
        },
        active: { control: 'boolean' },
        iconOnly: { control: 'boolean' },
        disabled: { control: 'boolean' },
        onClick: { action: 'clicked' },
    },
};

export const Primary = {
    args: {
        variant: 'primary',
        children: 'Завантажити MP3',
    },
};

export const Secondary = {
    args: {
        variant: 'secondary',
        children: 'Світла тема',
    },
};

export const Danger = {
    args: {
        variant: 'danger',
        children: 'Скинути фільтри',
    },
};

export const Ghost = {
    args: {
        variant: 'ghost',
        children: 'Дія без фону',
    },
};

export const Active = {
    args: {
        variant: 'secondary',
        active: true,
        children: 'Стовпчиковий',
    },
};

export const Small = {
    args: {
        variant: 'secondary',
        size: 'sm',
        children: 'Компактна кнопка',
    },
};

export const Disabled = {
    args: {
        variant: 'primary',
        disabled: true,
        children: 'Недоступно',
    },
};

export const IconOnly = {
    args: {
        variant: 'ghost',
        size: 'sm',
        iconOnly: true,
        active: true,
        'aria-label': 'Додати в обране',
        children: <HeartIcon filled />,
    },
};

export const AllVariants = {
    render: () => (
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="secondary" active>Active</Button>
            <Button variant="primary" disabled>Disabled</Button>
        </div>
    ),
};
