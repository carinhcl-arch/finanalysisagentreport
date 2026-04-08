import React, { useState } from 'react';
import { Input, Select, Space, Row, Col, Empty, Pagination, Checkbox, Button, Modal, message, Segmented, Table, Avatar, Tag, Tooltip } from 'antd';
import { 
  SearchOutlined, 
  FilterOutlined, 
  DeleteOutlined, 
  StarOutlined, 
  AppstoreOutlined, 
  BarsOutlined,
  EyeOutlined,
  EditOutlined,
  ShareAltOutlined,
  HistoryOutlined,
  UserOutlined,
  MoreOutlined
} from '@ant-design/icons';
import ReportCard from './ReportCard';
import ManagementModal from './ManagementModal';
import { Report, ReportStatus } from '../../types';

interface ReportListProps {
  mainTab: 'created' | 'pushed';
  reports: Report[];
}

const ReportList: React.FC<ReportListProps> = ({ mainTab, reports }) => {
  const [searchText, setSearchText] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [permissionModalOpen, setPermissionModalOpen] = useState(false);
  const [activeReport, setActiveReport] = useState<Report | null>(null);
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [createdFilter, setCreatedFilter] = useState<'all' | 'draft' | 'published'>('all');
  const [pushedFilter, setPushedFilter] = useState<'all' | 'edit' | 'view'>('all');

  const filteredReports = reports.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchText.toLowerCase()) ||
                         r.creator.toLowerCase().includes(searchText.toLowerCase());
    
    if (!matchesSearch) return false;

    if (mainTab === 'created') {
      if (createdFilter === 'draft') return r.status === 'draft';
      if (createdFilter === 'published') return r.status === 'published';
    } else {
      if (pushedFilter === 'edit') return r.status === 'shared-edit';
      if (pushedFilter === 'view') return r.status === 'shared-view';
    }
    
    return true;
  });

  const handleAction = (action: string, report: Report) => {
    switch (action) {
      case 'permission':
        setActiveReport(report);
        setPermissionModalOpen(true);
        break;
      case 'delete':
        Modal.confirm({
          title: '确认删除',
          content: `确定要删除报告 "${report.title}" 吗？此操作不可撤销。`,
          okText: '确认',
          cancelText: '取消',
          okButtonProps: { danger: true },
          onOk: () => {
            message.success('删除成功');
          },
        });
        break;
      case 'view':
        message.info(`正在打开报告: ${report.title}`);
        break;
      case 'edit':
        message.info(`正在编辑报告: ${report.title}`);
        break;
      default:
        message.info(`执行操作: ${action}`);
    }
  };

  const columns = [
    {
      title: '报告名称',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: Report) => (
        <Space size="middle">
          <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center text-blue-500">
            <BarsOutlined />
          </div>
          <span className="font-bold text-slate-700">{text}</span>
        </Space>
      ),
    },
    {
      title: '拥有者',
      dataIndex: 'owner',
      key: 'owner',
      render: (text: string) => (
        <Space size="small">
          <Avatar size={20} icon={<UserOutlined />} className="bg-slate-100 text-slate-400" />
          <span className="text-slate-600">{text}</span>
        </Space>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const config: Record<string, { color: string, label: string }> = {
          'draft': { color: 'default', label: '草稿' },
          'published': { color: 'blue', label: '已发布' },
          'shared-edit': { color: 'orange', label: '可编辑' },
          'shared-view': { color: 'green', label: '仅查看' },
        };
        const item = config[status] || config['draft'];
        return <Tag borderless color={item.color}>{item.label}</Tag>;
      },
    },
    {
      title: '最后更新',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: (text: string) => <span className="text-slate-400 text-xs">{text}</span>,
    },
    {
      title: '操作',
      key: 'actions',
      align: 'right' as const,
      render: (_: any, record: Report) => (
        <Space>
          <Tooltip title="查看">
            <Button type="text" size="small" icon={<EyeOutlined />} onClick={() => handleAction('view', record)} />
          </Tooltip>
          <Tooltip title="管理">
            <Button type="text" size="small" icon={<ShareAltOutlined />} onClick={() => handleAction('permission', record)} />
          </Tooltip>
          <Button type="text" size="small" icon={<MoreOutlined />} />
        </Space>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <Space size="middle" wrap>
          <Input
            placeholder="搜索报告名称、创建人..."
            prefix={<SearchOutlined className="text-slate-400" />}
            className="w-64 lg:w-80 rounded-xl h-10"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
          
          {mainTab === 'created' ? (
            <Segmented
              options={[
                { label: '全部', value: 'all' },
                { label: '草稿', value: 'draft' },
                { label: '已发布', value: 'published' },
              ]}
              value={createdFilter}
              onChange={(v) => setCreatedFilter(v as any)}
              className="bg-slate-50 p-1 rounded-lg"
            />
          ) : (
            <Segmented
              options={[
                { label: '全部', value: 'all' },
                { label: '可编辑', value: 'edit' },
                { label: '仅查看', value: 'view' },
              ]}
              value={pushedFilter}
              onChange={(v) => setPushedFilter(v as any)}
              className="bg-slate-50 p-1 rounded-lg"
            />
          )}

          <Button icon={<FilterOutlined />} className="rounded-lg h-10">筛选</Button>
        </Space>

        <Space size="middle">
          {selectedIds.length > 0 && (
            <Space className="mr-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <span className="text-sm text-blue-600 font-bold">已选 {selectedIds.length} 项</span>
              <Button danger type="text" icon={<DeleteOutlined />} onClick={() => setSelectedIds([])}>取消</Button>
              <Button danger icon={<DeleteOutlined />} className="rounded-lg">批量删除</Button>
            </Space>
          )}
          
          <Segmented
            options={[
              { value: 'card', icon: <AppstoreOutlined /> },
              { value: 'list', icon: <BarsOutlined /> },
            ]}
            value={viewMode}
            onChange={(v) => setViewMode(v as any)}
            className="bg-slate-50 p-1 rounded-lg"
          />
        </Space>
      </div>

      {filteredReports.length > 0 ? (
        <>
          {viewMode === 'card' ? (
            <Row gutter={[24, 24]}>
              {filteredReports.map(report => (
                <Col xs={24} sm={12} md={8} lg={6} key={report.id}>
                  <div className="relative">
                    <div className="absolute top-3 left-3 z-10">
                      <Checkbox 
                        checked={selectedIds.includes(report.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedIds([...selectedIds, report.id]);
                          } else {
                            setSelectedIds(selectedIds.filter(id => id !== report.id));
                          }
                        }}
                      />
                    </div>
                    <ReportCard report={report} onAction={handleAction} />
                  </div>
                </Col>
              ))}
            </Row>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <Table
                rowSelection={{
                  selectedRowKeys: selectedIds,
                  onChange: (keys) => setSelectedIds(keys as string[]),
                }}
                columns={columns}
                dataSource={filteredReports.map(r => ({ ...r, key: r.id }))}
                pagination={false}
                className="report-table"
              />
            </div>
          )}
          
          <div className="flex justify-between items-center mt-8">
            <span className="text-slate-400 text-sm">共 {filteredReports.length} 条数据</span>
            <Pagination defaultCurrent={1} total={filteredReports.length} pageSize={12} />
          </div>
        </>
      ) : (
        <Empty 
          image={Empty.PRESENTED_IMAGE_SIMPLE} 
          description={<span className="text-slate-400">暂无报告数据</span>} 
          className="my-32" 
        />
      )}

      <ManagementModal
        open={permissionModalOpen}
        report={activeReport}
        onClose={() => setPermissionModalOpen(false)}
        onSave={(v) => {
          console.log('Save:', v);
          message.success('权限更新成功');
          setPermissionModalOpen(false);
        }}
      />

      <style>{`
        .report-table .ant-table-thead > tr > th {
          background: #f8fbff;
          color: #64748b;
          font-weight: 600;
          font-size: 13px;
          border-bottom: 1px solid #f1f5f9;
        }
        .report-table .ant-table-tbody > tr > td {
          padding: 16px;
          border-bottom: 1px solid #f8fbff;
        }
        .report-table .ant-table-row:hover > td {
          background: #f8fbff !important;
        }
      `}</style>
    </div>
  );
};

export default ReportList;
