# Pagination Component

A comprehensive pagination component with all features from Ant Design and Material UI.

## Features

### Ant Design Features
- **showTotal**: Display total item count and range
- **showQuickJumper**: Input to jump to specific pages
- **showSizeChanger**: Page size selector dropdown

### Material UI Features
- **boundaryCount**: Number of always visible pages at beginning and end (default: 1)
- **siblingCount**: Number of always visible pages before/after current page (default: 1)
- **showFirstButton**: Show first page button
- **showLastButton**: Show last page button
- **hidePrevButton**: Hide previous page button
- **hideNextButton**: Hide next page button
- **variants**: "text" and "outlined" styles
- **sizes**: "sm", "md", "lg"
- **shapes**: "circular" and "rounded"

### Common Features
- Controlled and uncontrolled modes
- Keyboard navigation (Arrow keys, Enter, Space)
- Full accessibility support (aria-label, aria-current)
- Customizable icons and slots
- Smooth animations
- Mobile responsive

## Usage

### Basic Usage
```tsx
import { Pagination } from "./pagination";

function Example() {
  return <Pagination count={20} />;
}
```

### Controlled Mode
```tsx
const [currentPage, setCurrentPage] = useState(1);

<Pagination
  count={100}
  page={currentPage}
  onChange={(page) => setCurrentPage(page)}
/>
```

### With Total and Quick Jumper
```tsx
<Pagination
  count={500}
  showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
  showQuickJumper={true}
/>
```

### With Size Changer
```tsx
<Pagination
  count={200}
  showSizeChanger={true}
  pageSizeOptions={[10, 25, 50, 100]}
/>
```

### With First and Last Buttons
```tsx
<Pagination
  count={50}
  showFirstButton={true}
  showLastButton={true}
  showFirstButton={true}
  showLastButton={true}
/>
```

## Props

### Common Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| count | number | required | Total number of pages |
| page | number | - | Current page (controlled) |
| defaultPage | number | 1 | Initial page (uncontrolled) |
| onChange | function | - | Callback when page changes |
| size | "sm" \| "md" \| "lg" | "md" | Size of pagination items |
| variant | "text" \| "outlined" | "text" | Visual variant |
| shape | "circular" \| "rounded" | "circular" | Shape of pagination items |
| disabled | boolean | false | Disable the entire pagination |
| className | string | - | Additional CSS classes |
| style | CSSProperties | - | Inline styles |

### Ant Design Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| showTotal | boolean \| function | false | Show total item count |
| showQuickJumper | boolean \| object | false | Quick jump input |
| showSizeChanger | boolean | false | Page size selector |
| pageSizeOptions | (string \| number)[] | \[10, 20, 50, 100\] | Page size options |

### Material UI Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| boundaryCount | number | 1 | Visible pages at boundaries |
| siblingCount | number | 1 | Visible pages before/after current page |
| hidePrevButton | boolean | false | Hide previous button |
| hideNextButton | boolean | false | Hide next button |
| showFirstButton | boolean | false | Show first button |
| showLastButton | boolean | false | Show last button |

## Accessibility

The pagination component is fully accessible:
- Uses proper ARIA labels for navigation
- Supports keyboard navigation (Arrow keys, Enter, Space)
- Includes aria-current for current page
- Proper semantic HTML structure

## Styling

### CSS Classes

- **wrapper**: Main container
- **item**: Pagination item
- **selected**: Selected item
- **disabled**: Disabled item
- **navButton**: Navigation buttons
- **ellipsis**: Ellipsis separator

### Customization

You can customize the component using the `slots` prop:
```tsx
<Pagination
  slots={{
    previous: <CustomPreviousIcon />,
    next: <CustomNextIcon />,
    first: <CustomFirstIcon />,
    last: <CustomLastIcon />,
  }}
/>
```

## Examples

### Complete Example
```tsx
import { Pagination } from "./pagination";
import { useState } from "react";

function CompleteExample() {
  const [currentPage, setCurrentPage] = useState(3);
  const [pageSize, setPageSize] = useState(20);

  return (
    <div>
      <Pagination
        count={200}
        page={currentPage}
        onChange={(page) => setCurrentPage(page)}
        showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
        showQuickJumper={true}
        showSizeChanger={true}
        pageSizeOptions={[10, 25, 50, 100]}
        showFirstButton={true}
        showLastButton={true}
        size="md"
        variant="text"
        shape="circular"
      />
    </div>
  );
}
```

## Migration Guide

### From Ant Design
```tsx
// Ant Design
<Pagination total={100} pageSize={10} showTotal={true} />

// lumina-components
<Pagination count={10} showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`} />
```

### From Material UI
```tsx
// Material UI
<Pagination count={10} boundaryCount={2} siblingCount={1} />

// lumina-components
<Pagination count={10} boundaryCount={2} siblingCount={1} />
```

## Theme Integration

The component supports CSS-in-JS styling and can be customized using the `cva` (class-variance-authority) pattern. You can override styles using the standard CSS approach or by providing custom classNames.

## Browser Support

The pagination component supports all modern browsers and uses feature detection for enhanced compatibility.

## Testing

The component includes comprehensive tests covering:
- Basic functionality
- Controlled/uncontrolled modes
- Keyboard navigation
- Accessibility
- Custom events
- Disabled states

## Performance

The pagination component is optimized for performance:
- Minimal re-renders
- Efficient state management
- Memoized calculations for page ranges
- Lazy loading for large page counts
