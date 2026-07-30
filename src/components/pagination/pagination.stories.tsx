import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination } from "./pagination";
import readme from "./README.md?raw";

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  parameters: {
    docs: {
      description: {
        component: "A comprehensive pagination component with all features from Ant Design and Material UI.",
      },
      page: readme,
    },
  },
  argTypes: {
    count: {
      control: "number",
      description: "Total number of pages",
    },
    page: {
      control: "number",
      description: "Current page (controlled)",
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "Size of pagination items",
    },
    variant: {
      control: "radio",
      options: ["text", "outlined"],
      description: "Visual variant",
    },
    shape: {
      control: "radio",
      options: ["circular", "rounded"],
      description: "Shape of pagination items",
    },
    showTotal: {
      control: "boolean",
      description: "Show total item count",
    },
    showQuickJumper: {
      control: "boolean",
      description: "Show quick jump input",
    },
    showSizeChanger: {
      control: "boolean",
      description: "Show page size selector",
    },
    showFirstButton: {
      control: "boolean",
      description: "Show first page button",
    },
    showLastButton: {
      control: "boolean",
      description: "Show last page button",
    },
    hidePrevButton: {
      control: "boolean",
      description: "Hide previous page button",
    },
    hideNextButton: {
      control: "boolean",
      description: "Hide next page button",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Basic: Story = {
  args: {
    count: 10,
    page: 1,
    showTotal: false,
  },
};

export const Controlled: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(3);
    return (
      <div>
        <p>Current page: {currentPage}</p>
        <Pagination
          count={20}
          page={currentPage}
          onChange={(page) => setCurrentPage(page)}
          showTotal={true}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with controlled state",
      },
    },
  },
};

export const SimpleMode: Story = {
  render: () => {
    return (
      <Pagination
        count={5}
        page={1}
        showTotal={false}
        showQuickJumper={false}
        showSizeChanger={false}
        showFirstButton={false}
        showLastButton={false}
        hidePrevButton={false}
        hideNextButton={false}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Simple pagination mode (only page buttons)",
      },
    },
  },
};

export const WithQuickJumper: Story = {
  render: () => {
    return (
      <Pagination
        count={50}
        page={1}
        showQuickJumper={true}
        showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with quick jump feature (Ant Design style)",
      },
    },
  },
};

export const WithSizeChanger: Story = {
  render: () => {
    return (
      <Pagination
        count={100}
        page={1}
        showSizeChanger={true}
        showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
        pageSizeOptions={[10, 25, 50, 100]}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with page size selector (Ant Design style)",
      },
    },
  },
};

export const WithFirstAndLastButtons: Story = {
  render: () => {
    return (
      <Pagination
        count={50}
        page={1}
        showFirstButton={true}
        showLastButton={true}
        showTotal={true}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with first and last buttons (MUI style)",
      },
    },
  },
};

export const CompactMode: Story = {
  render: () => {
    return (
      <Pagination
        count={10}
        page={1}
        showFirstButton={false}
        showLastButton={false}
        hidePrevButton={true}
        hideNextButton={true}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Compact pagination mode",
      },
    },
  },
};

export const Sizes: Story = {
  render: () => {
    return (
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-2">Small size</p>
          <Pagination count={20} size="sm" page={1} />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Medium size (default)</p>
          <Pagination count={20} size="md" page={1} />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Large size</p>
          <Pagination count={20} size="lg" page={1} />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Different size variations",
      },
    },
  },
};

export const Variants: Story = {
  render: () => {
    return (
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-2">Text variant</p>
          <Pagination count={10} variant="text" page={1} />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Outlined variant</p>
          <Pagination count={10} variant="outlined" page={1} />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Different visual variants",
      },
    },
  },
};

export const Shapes: Story = {
  render: () => {
    return (
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-2">Circular shape</p>
          <Pagination count={10} shape="circular" page={1} />
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-2">Rounded shape</p>
          <Pagination count={10} shape="rounded" page={1} />
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Different shape variations",
      },
    },
  },
};

export const WithEllipsis: Story = {
  render: () => {
    return (
      <Pagination
        count={100}
        page={8}
        boundaryCount={2}
        siblingCount={2}
        showTotal={true}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with ellipsis for large page counts",
      },
    },
  },
};

export const Disabled: Story = {
  render: () => {
    return (
      <Pagination
        count={10}
        page={1}
        disabled={true}
        showTotal={true}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Disabled pagination",
      },
    },
  },
};

export const AllFeatures: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(3);

    return (
      <div className="space-y-6">
        <div>
          <Pagination
            count={200}
            page={currentPage}
            onChange={(page) => setCurrentPage(page)}
            showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} items`}
            showQuickJumper={true}
            showSizeChanger={true}
            pageSizeOptions={[10, 20, 50, 100]}
            showFirstButton={true}
            showLastButton={true}
            size="md"
            variant="text"
            shape="circular"
          />
        </div>
        <div className="text-sm text-gray-600">
          <p>Current page: {currentPage}</p>
          <p>All features demonstration</p>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Pagination with all features enabled (combining Ant Design and MUI patterns)",
      },
    },
  },
};