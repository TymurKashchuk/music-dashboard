import Badge from './Badge.jsx';

export default {
    title: 'Design System/Atoms/Badge',
    component: Badge,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['neutral', 'primary', 'danger'],
        },
        size: {
            control: 'select',
            options: ['sm', 'md'],
        },
    },
};

export const Neutral = {
    args: {
        variant: 'neutral',
        children: 'Electronic',
    },
};

export const Primary = {
    args: {
        variant: 'primary',
        children: 'API',
    },
};

export const Danger = {
    args: {
        variant: 'danger',
        children: 'Помилка',
    },
};

export const Medium = {
    args: {
        variant: 'neutral',
        size: 'md',
        children: 'Ambient',
    },
};

export const AllVariants = {
    render: () => (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="primary" size="md">Medium</Badge>
        </div>
    ),
};
