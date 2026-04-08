import React from 'react';
import { Card as AntdCard, Tag, Button, Dropdown, Space, Tooltip, Avatar } from 'antd';
import {
  EllipsisOutlined,
  EditOutlined,
  DeleteOutlined,
  ShareAltOutlined,
  EyeOutlined,
  HistoryOutlined,
  FileTextOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Report } from '../../types';

const Card = AntdCard as any;
const { Meta } = Card;

interface ReportCardProps {
  report: Report;
  onAction: (action: string, report: Report) => void;
}

const ReportCard: React.FC<ReportCardProps> = ({ report, onAction }) => {
  const getStatusTag = () => {
    switch (report.status) {
      case 'draft':
        return <Tag color="default" className="m-0 border-none bg-slate-100 text-slate-500">草稿</Tag>;
      case 'published':
        return <Tag color="blue" className="m-0 border-none bg-blue-50 text-blue-600">已发布</Tag>;
      case 'shared-edit':
        return <Tag color="orange" className="m-0 border-none bg-orange-50 text-orange-600">可编辑</Tag>;
      case 'shared-view':
        return <Tag color="green" className="m-0 border-none bg-green-50 text-green-600">仅查看</Tag>;
      default:
        return null;
    }
  };

  const menuItems = [
    { key: 'edit', label: '编辑报告', icon: <EditOutlined /> },
    { key: 'rename', label: '重命名', icon: <EditOutlined /> },
    { type: 'divider' as const },
    { key: 'delete', label: '删除报告', icon: <DeleteOutlined />, danger: true },
  ];

  return (
    <Card
      hoverable
      className="group border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 rounded-2xl"
      cover={
        <div className="h-40 bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center relative overflow-hidden">
          {/* Decorative background icons */}
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
            <FileTextOutlined style={{ fontSize: '120px' }} className="text-blue-600" />
          </div>
          
          {report.thumbnail ? (
            <img
              src={report.thumbnail}
              alt={report.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-500">
                <FileTextOutlined className="text-3xl" />
              </div>
            </div>
          )}
          
          <div className="absolute top-3 right-3">
            {getStatusTag()}
          </div>
        </div>
      }
      actions={[
        <div key="view" className="hover:text-blue-600 transition-colors py-2 flex items-center justify-center gap-2" onClick={() => onAction('view', report)}>
          <EyeOutlined />
          <span className="text-xs font-medium">查看</span>
        </div>,
        <div key="permission" className="hover:text-blue-600 transition-colors py-2 flex items-center justify-center gap-2 border-l border-slate-100" onClick={() => onAction('permission', report)}>
          <ShareAltOutlined />
          <span className="text-xs font-medium">管理</span>
        </div>,
        <Dropdown menu={{ items: menuItems, onClick: ({ key }) => onAction(key, report) }} key="more" trigger={['click']}>
          <div className="hover:text-blue-600 transition-colors py-2 flex items-center justify-center border-l border-slate-100">
            <EllipsisOutlined className="text-lg" />
          </div>
        </Dropdown>,
      ]}
    >
      <Meta
        title={
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-slate-800 font-bold text-base">{report.title}</span>
          </div>
        }
        description={
          <div className="flex flex-col gap-2 mt-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Avatar size={18} icon={<UserOutlined />} className="bg-slate-100 text-slate-400" />
              <span className="truncate">拥有者: {report.owner}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <HistoryOutlined className="text-[10px]" />
              <span>更新于 {report.updatedAt}</span>
            </div>
          </div>
        }
      />
    </Card>
  );
};

export default ReportCard;
