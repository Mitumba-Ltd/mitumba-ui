/* eslint-disable react/jsx-no-bind, prefer-arrow-callback */
import React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Drawer from '@mui/material/Drawer';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Slider from '@mui/material/Slider';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { colors, spacing, typography, radius } from '@mitumba/tokens';
import { SemanticTitle } from '../../../internal/SemanticTitle';
import type { HeadingLevel } from '../../../types/semantic';
import type { FilterFacetGroup, SearchFilterSheetProps, FilterState } from './SearchFilterSheet.types';
import { formatMoney, useMitumbaFormat } from '../../../format';

const DEFAULT_CATEGORIES = ['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Shoes', 'Bags', 'Accessories', 'Kids'];
const CONDITIONS = ['New', 'Like New', 'Good', 'Fair'];
const DEFAULT_CITIES = ['Nairobi', 'Mombasa', 'Kisumu', 'Eldoret', 'Nakuru', 'Kisii'];
const SORT_OPTIONS = [
  { value: 'relevant', label: 'Relevant' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
] as const;

function SectionHeader({
  children,
  id,
  titleLevel,
}: {
  children: React.ReactNode;
  id?: string;
  titleLevel?: HeadingLevel;
}): React.ReactElement {
  return (
    <SemanticTitle
      titleLevel={titleLevel}
      id={id}
      sx={{
        fontWeight: 700,
        color: colors.textPrimary,
        fontSize: typography.fontSizes.base,
        mb: `${String(spacing.md)}px`,
      }}
    >
      {children}
    </SemanticTitle>
  );
}

function ChipGroup({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}): React.ReactElement {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${String(spacing.sm)}px` }}>
      {options.map(function renderChip(option) {
        const isSelected = selected.includes(option);
        return (
          <Chip
            key={option}
            label={option}
            variant={isSelected ? 'filled' : 'outlined'}
            color={isSelected ? 'primary' : 'default'}
            onClick={() => onToggle(option)}
          />
        );
      })}
    </Box>
  );
}

function FacetSection({
  group,
  selected,
  onToggle,
  titleLevel,
  headerId,
}: {
  group: FilterFacetGroup;
  selected: string[];
  onToggle: (value: string) => void;
  titleLevel?: HeadingLevel;
  headerId: string;
}): React.ReactElement {
  return (
    <Box role="group" aria-labelledby={headerId}>
      <SectionHeader id={headerId} titleLevel={titleLevel}>{group.title}</SectionHeader>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${String(spacing.sm)}px` }}>
        {group.options.map(function renderFacet(option) {
          const isSelected = selected.includes(option.value);
          const label = option.count === undefined ? option.label : `${option.label} (${String(option.count)})`;
          return (
            <Chip
              key={option.value}
              label={label}
              aria-pressed={isSelected}
              variant={isSelected ? 'filled' : 'outlined'}
              color={isSelected ? 'primary' : 'default'}
              onClick={() => onToggle(option.value)}
              icon={option.swatch ? (
                <Box
                  component="span"
                  aria-hidden
                  sx={{ width: 14, height: 14, borderRadius: radius.full, bgcolor: option.swatch, border: `1px solid ${colors.border}`, ml: `${String(spacing.xs)}px` }}
                />
              ) : undefined}
            />
          );
        })}
      </Box>
    </Box>
  );
}

export function SearchFilterSheet({
  filters,
  onFiltersChange,
  onApply,
  onClear,
  onClose,
  open,
  resultCount,
  showVaziFilter = true,
  title,
  titleLevel,
  sectionTitleLevel,
  cities,
  categories,
  desktopPresentation = 'inline',
  facets,
  selectedFacets,
  onFacetsChange,
  showLocation = true,
}: SearchFilterSheetProps): React.ReactElement {
  const { money } = useMitumbaFormat();
  const cityOptions = [...(cities ?? DEFAULT_CITIES), 'All'];
  const categoryOptions = categories ?? DEFAULT_CATEGORIES;
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const baseId = React.useId();
  const regionLabel = title ?? 'Search filters';
  const sortId = `${baseId}-sort`;
  const categoriesId = `${baseId}-categories`;
  const conditionId = `${baseId}-condition`;
  const priceId = `${baseId}-price`;
  const locationId = `${baseId}-location`;

  function handleChipToggle(key: 'categories' | 'conditions', value: string) {
    const current = filters[key];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onFiltersChange({ ...filters, [key]: next });
  }

  function handleFacetToggle(group: FilterFacetGroup, value: string) {
    const current = selectedFacets?.[group.id] ?? [];
    const multiple = group.multiple ?? true;
    let next: string[];
    if (current.includes(value)) next = current.filter((v) => v !== value);
    else next = multiple ? [...current, value] : [value];
    onFacetsChange?.({ ...(selectedFacets ?? {}), [group.id]: next });
  }

  function handleCitySelect(city: string) {
    onFiltersChange({ ...filters, city: city === 'All' ? null : city });
  }

  function handlePriceChange(_: Event, value: number | number[]) {
    onFiltersChange({ ...filters, priceRange: value as [number, number] });
  }

  function handleSortChange(e: React.ChangeEvent<HTMLInputElement>) {
    onFiltersChange({ ...filters, sort: e.target.value as FilterState['sort'] });
  }

  function handleVaziToggle(e: React.ChangeEvent<HTMLInputElement>) {
    onFiltersChange({ ...filters, vaziOnly: e.target.checked });
  }

  const priceValue: [number, number] = filters.priceRange ?? [0, 20000];

  const content = (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${String(spacing.xl)}px` }}>
      {title && (
        <SemanticTitle
          titleLevel={titleLevel}
          sx={{
            fontWeight: 800,
            color: colors.textPrimary,
            fontSize: typography.fontSizes.lg,
          }}
        >
          {title}
        </SemanticTitle>
      )}

      {/* Sort By */}
      <Box role="group" aria-labelledby={sortId}>
        <SectionHeader id={sortId} titleLevel={sectionTitleLevel}>Sort By</SectionHeader>
        <RadioGroup value={filters.sort} onChange={handleSortChange}>
          {SORT_OPTIONS.map(function renderRadio(opt) {
            return <FormControlLabel key={opt.value} value={opt.value} control={<Radio />} label={opt.label} />;
          })}
        </RadioGroup>
      </Box>

      {/* Categories */}
      <Box role="group" aria-labelledby={categoriesId}>
        <SectionHeader id={categoriesId} titleLevel={sectionTitleLevel}>Categories</SectionHeader>
        <ChipGroup
          options={categoryOptions}
          selected={filters.categories}
          onToggle={(v) => handleChipToggle('categories', v)}
        />
      </Box>

      {/* Condition */}
      <Box role="group" aria-labelledby={conditionId}>
        <SectionHeader id={conditionId} titleLevel={sectionTitleLevel}>Condition</SectionHeader>
        <ChipGroup
          options={CONDITIONS}
          selected={filters.conditions}
          onToggle={(v) => handleChipToggle('conditions', v)}
        />
      </Box>

      {(facets ?? []).filter((group) => group.options.length > 0).map(function renderFacetGroup(group) {
        return (
          <FacetSection
            key={group.id}
            group={group}
            selected={selectedFacets?.[group.id] ?? []}
            onToggle={(value) => handleFacetToggle(group, value)}
            titleLevel={sectionTitleLevel}
            headerId={`${baseId}-facet-${group.id}`}
          />
        );
      })}

      {/* Price Range */}
      <Box role="group" aria-labelledby={priceId}>
        <SectionHeader id={priceId} titleLevel={sectionTitleLevel}>Price Range</SectionHeader>
        <Slider
          value={priceValue}
          onChange={handlePriceChange}
          min={0}
          max={20000}
          step={100}
          valueLabelDisplay="auto"
          getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
          sx={{ color: colors.green }}
        />
        <Typography variant="body2" sx={{ color: colors.textSecondary }}>
          {formatMoney(priceValue[0], money)} – {formatMoney(priceValue[1], money)}
        </Typography>
      </Box>

      {/* Location */}
      {showLocation && (
      <Box role="group" aria-labelledby={locationId}>
        <SectionHeader id={locationId} titleLevel={sectionTitleLevel}>Location</SectionHeader>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: `${String(spacing.sm)}px` }}>
          {cityOptions.map(function renderCity(city) {
            const isSelected = city === 'All' ? filters.city === null : filters.city === city;
            return (
              <Chip
                key={city}
                label={city}
                variant={isSelected ? 'filled' : 'outlined'}
                color={isSelected ? 'primary' : 'default'}
                onClick={() => handleCitySelect(city)}
              />
            );
          })}
        </Box>
      </Box>
      )}

      {/* VAZI Eligible Only */}
      {showVaziFilter && (
        <Box>
          <FormControlLabel
            control={<Switch checked={filters.vaziOnly ?? false} onChange={handleVaziToggle} />}
            label="VAZI Eligible Only"
          />
        </Box>
      )}
    </Box>
  );

  const showLabel = resultCount !== undefined ? `Show ${String(resultCount)} Results` : 'Show Results';

  if (isDesktop && desktopPresentation === 'dialog') {
    return (
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
        scroll="paper"
        aria-label={regionLabel}
        PaperProps={{ sx: { borderRadius: `${String(radius.xl)}px`, maxHeight: '85vh' } }}
      >
        <DialogContent dividers sx={{ p: `${String(spacing.xl)}px` }}>
          <Box component="section" role="region" aria-label={regionLabel}>
            {content}
          </Box>
        </DialogContent>
        <DialogActions sx={{ gap: `${String(spacing.md)}px`, p: `${String(spacing.lg)}px` }}>
          <Button onClick={onClear} variant="text">Clear All</Button>
          <Button onClick={onApply} variant="contained">{showLabel}</Button>
        </DialogActions>
      </Dialog>
    );
  }

  if (isDesktop) {
    return (
      <Box component="section" role="region" aria-label={regionLabel} sx={{ p: `${String(spacing.xl)}px` }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: `${String(spacing.lg)}px` }}>
          <Button onClick={onClear} variant="text">Clear All</Button>
        </Box>
        {content}
        <Button
          variant="contained"
          fullWidth
          onClick={onApply}
          sx={{ mt: `${String(spacing.xl)}px` }}
        >
          Apply Filters
        </Button>
      </Box>
    );
  }

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        'aria-label': regionLabel,
        sx: {
          maxHeight: '85vh',
          borderTopLeftRadius: `${String(radius.xxl)}px`,
          borderTopRightRadius: `${String(radius.xxl)}px`,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {/* Drag handle */}
      <Box sx={{ display: 'flex', justifyContent: 'center', pt: `${String(spacing.md)}px`, pb: `${String(spacing.sm)}px` }}>
        <Box sx={{ width: 36, height: 4, borderRadius: radius.full, backgroundColor: colors.border }} />
      </Box>

      {/* Scrollable content */}
      <Box
        component="section"
        role="region"
        aria-label={regionLabel}
        sx={{ flex: 1, overflow: 'auto', px: `${String(spacing.lg)}px`, py: `${String(spacing.md)}px` }}
      >
        {content}
      </Box>

      {/* Sticky footer */}
      <Box
        sx={{
          display: 'flex',
          gap: `${String(spacing.md)}px`,
          p: `${String(spacing.lg)}px`,
          borderTop: `1px solid ${colors.divider}`,
        }}
      >
        <Button onClick={onClear} variant="text" sx={{ flex: 1 }}>Clear All</Button>
        <Button onClick={onApply} variant="contained" sx={{ flex: 2 }}>
          {showLabel}
        </Button>
      </Box>
    </Drawer>
  );
}
