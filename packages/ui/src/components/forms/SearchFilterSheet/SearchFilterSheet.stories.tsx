
import type { Meta, StoryObj } from '@storybook/react';
import { SearchFilterSheet } from './SearchFilterSheet';
import type { FilterState } from './SearchFilterSheet.types';

const meta: Meta<typeof SearchFilterSheet> = {
  title: 'Forms/SearchFilterSheet',
  component: SearchFilterSheet,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SearchFilterSheet>;

const defaultFilters: FilterState = {
  categories: [],
  conditions: [],
  priceRange: null,
  city: null,
  sort: 'relevant',
  vaziOnly: false,
};

export const Default: Story = {
  args: {
    open: true,
    filters: defaultFilters,
    onFiltersChange: () => {},
    onApply: () => {},
    onClear: () => {},
    onClose: () => {},
    resultCount: 128,
  },
};

export const Closed: Story = {
  args: {
    ...Default.args,
    open: false,
  },
};

export const WithFiltersApplied: Story = {
  args: {
    ...Default.args,
    filters: {
      categories: ['Tops', 'Dresses'],
      conditions: ['New'],
      priceRange: [500, 8000],
      city: 'Nairobi',
      sort: 'price_asc',
      vaziOnly: true,
    },
    resultCount: 23,
  },
};

export const WithoutVaziFilter: Story = {
  args: {
    ...Default.args,
    showVaziFilter: false,
  },
};

export const Desktop: Story = {
  args: { ...Default.args },
  parameters: {
    viewport: { defaultViewport: 'desktop' },
    chromatic: { viewports: [1280] },
  },
};

export const WithHeadingDesktop: Story = {
  args: { ...Default.args, title: 'Refine results', titleLevel: 2, sectionTitleLevel: 3 },
  parameters: {
    viewport: { defaultViewport: 'desktop' },
    chromatic: { viewports: [1280] },
  },
};

export const WithHeadingMobile: Story = {
  args: { ...Default.args, title: 'Refine results', titleLevel: 2, sectionTitleLevel: 3 },
  parameters: {
    viewport: { defaultViewport: 'mobile' },
    chromatic: { viewports: [375] },
  },
};

export const CustomCategories: Story = {
  args: {
    ...Default.args,
    categories: ['Tops', 'Bottoms', 'Dresses', 'Curtains', 'Bedding', 'Towels', 'Rugs', 'Fabric'],
  },
};

export const WithFacets: Story = {
  args: {
    ...Default.args,
    showLocation: false,
    facets: [
      { id: 'brand', title: 'Brand', options: [{ value: 'nike', label: 'Nike', count: 12 }, { value: 'adidas', label: 'Adidas', count: 5 }] },
      { id: 'colour', title: 'Colour', options: [{ value: 'black', label: 'Black', count: 9, swatch: '#1A1A18' }, { value: 'red', label: 'Red', count: 2, swatch: '#C8312C' }] },
      { id: 'size', title: 'Size', multiple: false, options: [{ value: '41', label: '41', count: 3 }, { value: '42', label: '42', count: 6 }] },
    ],
    selectedFacets: { brand: ['nike'] },
  },
};

export const DialogOnDesktop: Story = {
  args: { ...Default.args, title: 'Filters', titleLevel: 2, desktopPresentation: 'dialog', open: true },
  parameters: {
    viewport: { defaultViewport: 'desktop' },
    chromatic: { viewports: [1280] },
  },
};
