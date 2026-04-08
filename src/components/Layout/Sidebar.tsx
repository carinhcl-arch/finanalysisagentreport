import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Divider, Modal, Input, message, Tooltip } from 'antd';
import {
  EditOutlined,
  FileTextOutlined,
  AppstoreOutlined,
  HistoryOutlined,
  PlusOutlined,
  UserOutlined,
  FolderOutlined,
  FolderAddOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import { Folder } from '../../types';

const { Sider } = Layout;

interface SidebarProps {
  activeKey: string;
  onSelect: (key: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeKey, onSelect }) => {
  return (
    <Sider
      theme="light"
      width={260}
      className="h-screen border-r border-slate-100 flex flex-col sticky top-0"
      style={{ background: '#ffffff' }}
    >
      <div className="p-6 flex items-center gap-3 mb-2">
        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
          <AppstoreOutlined className="text-white text-xl" />
        </div>
        <span className="font-extrabold text-xl text-slate-900 tracking-tight">智能体</span>
      </div>

      <div className="px-6 mb-6">
        <Button
          type="primary"
          icon={<PlusOutlined />}
          block
          size="large"
          className="bg-blue-600 hover:bg-blue-500 border-none shadow-md shadow-blue-100 h-11 rounded-xl font-bold"
        >
          新对话
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-3">
        <Menu
          mode="inline"
          selectedKeys={[activeKey]}
          onClick={({ key }) => onSelect(key)}
          className="border-none bg-transparent"
          items={[
            {
              key: 'my-reports',
              icon: <FileTextOutlined className="text-lg" />,
              label: <span className="font-medium">我的报告</span>,
            },
            {
              key: 'more',
              icon: <AppstoreOutlined className="text-lg" />,
              label: <span className="font-medium">更多工具</span>,
            },
          ]}
        />

        <Divider className="my-4 border-slate-50" />

        <div className="px-3 mb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">历史对话</span>
        </div>
        <Menu
          mode="inline"
          className="border-none bg-transparent"
          items={[
            {
              key: 'h1',
              icon: <HistoryOutlined />,
              label: <span className="text-sm text-slate-600">2024Q1 财报分析</span>,
            },
            {
              key: 'h2',
              icon: <HistoryOutlined />,
              label: <span className="text-sm text-slate-600">市场竞争调研</span>,
            },
          ]}
        />
      </div>

      <div className="p-4 border-t border-slate-50 bg-slate-50/30 flex items-center gap-3">
        <Avatar icon={<UserOutlined />} className="bg-blue-100 text-blue-600 shadow-sm" />
        <div className="flex flex-col overflow-hidden">
          <span className="text-sm font-bold text-slate-800 truncate">Carin H.</span>
          <span className="text-[10px] text-slate-400 font-medium truncate uppercase tracking-wider">管理员</span>
        </div>
        <Button type="text" icon={<MoreOutlined className="text-slate-400" />} className="ml-auto" />
      </div>
    </Sider>
  );
};

export default Sidebar;
