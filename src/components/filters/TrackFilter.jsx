import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card, FormField, Input, Select, Spinner } from '../../design-system';
import {
    INITIAL_FILTERS,
    resetFilters,
    selectFilters,
    setFilters,
} from '../../store/slices/filtersSlice.js';

const AVAILABLE_GENRES = [
    { value: 'all', label: 'Усі жанри' },
    { value: 'rock', label: 'Rock' },
    { value: 'pop', label: 'Pop' },
    { value: 'electronic', label: 'Electronic' },
    { value: 'hiphop', label: 'Hip-Hop' },
    { value: 'jazz', label: 'Jazz' },
    { value: 'classical', label: 'Classical' },
    { value: 'metal', label: 'Metal' },
    { value: 'acoustic', label: 'Acoustic' },
];

const LIMIT_OPTIONS = [
    { value: 10, label: '10 треків' },
    { value: 20, label: '20 треків' },
    { value: 50, label: '50 треків' },
];

const SORT_OPTIONS = [
    { value: 'popularity_total_desc', label: 'За популярністю' },
    { value: 'releasedate_desc', label: 'Найновіші релізи' },
    { value: 'duration_desc', label: 'Найдовші спочатку' },
    { value: 'duration_asc', label: 'Найкоротші спочатку' },
];

function TrackFilter({ isLoading = false }) {
    const dispatch = useDispatch();
    const filters = useSelector(selectFilters);

    const {
        register,
        control,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: filters,
        mode: 'onChange',
    });

    const formValues = useWatch({ control });

    useEffect(() => {
        if (formValues) {
            dispatch(setFilters({
                search: formValues.search || '',
                genre: formValues.genre || 'all',
                limit: Number(formValues.limit) || 20,
                order: formValues.order || 'popularity_total_desc',
            }));
        }
    }, [formValues, dispatch]);

    const handleReset = () => {
        reset(INITIAL_FILTERS);
        dispatch(resetFilters());
    };

    return (
        <Card className="filter-panel">
            <div className="filter-header">
                <div>
                    <h3>Панель пошуку та фільтрації</h3>
                    <p className="widget-desc">
                        Керуйте каталогом за допомогою react-hook-form з валідацією полів
                    </p>
                </div>

                <Button
                    variant="danger"
                    onClick={handleReset}
                    title="Скинути всі фільтри до початкових"
                >
                    Скинути фільтри
                </Button>
            </div>

            <div className="filter-controls">
                <FormField
                    label="Пошук треку:"
                    htmlFor="search-input"
                    error={errors.search?.message}
                    className="filter-search"
                >
                    <Input
                        id="search-input"
                        type="text"
                        placeholder="Введіть назву треку..."
                        autoComplete="off"
                        error={Boolean(errors.search)}
                        {...register('search', {
                            maxLength: {
                                value: 40,
                                message: 'Максимум 40 символів',
                            },
                            validate: (val) =>
                                !/[<>{}]/.test(val) || 'Заборонені спецсимволи (<, >, {, })',
                        })}
                    />
                </FormField>

                <FormField label="Жанр:" htmlFor="genre-select">
                    <Select
                        id="genre-select"
                        options={AVAILABLE_GENRES}
                        {...register('genre')}
                    />
                </FormField>

                <FormField label="Кількість:" htmlFor="limit-select">
                    <Select
                        id="limit-select"
                        options={LIMIT_OPTIONS}
                        {...register('limit', { valueAsNumber: true })}
                    />
                </FormField>

                <FormField label="Сортування:" htmlFor="order-select">
                    <Select
                        id="order-select"
                        options={SORT_OPTIONS}
                        {...register('order')}
                    />
                </FormField>
            </div>

            {isLoading && (
                <div className="filter-loading-indicator">
                    <Spinner size="sm" />
                    <small>Оновлення вибірки за фільтрами...</small>
                </div>
            )}
        </Card>
    );
}

export default TrackFilter;
