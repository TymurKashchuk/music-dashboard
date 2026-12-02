import Spinner from './Spinner.jsx';

export default {
    title: 'Design System/Atoms/Spinner',
    component: Spinner,
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
        },
    },
};

export const Small = {
    args: { size: 'sm' },
};

export const Medium = {
    args: { size: 'md' },
};

export const Large = {
    args: { size: 'lg' },
};

export const AllSizes = {
    render: () => (
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
        </div>
    ),
};
