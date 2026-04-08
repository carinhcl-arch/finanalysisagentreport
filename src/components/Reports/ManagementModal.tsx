import React, { useState } from 'react';
import { Modal, Form, Select, Radio, Input, Divider, Space, Avatar, Tag, Row, Col, List, Checkbox, Button, Tabs, Empty, Tooltip } from 'antd';
import { 
  UserOutlined, 
  TeamOutlined, 
  EyeOutlined, 
  SettingOutlined, 
  SearchOutlined, 
  InfoCircleOutlined,
  CloseOutlined,
  ImportOutlined,
  DeleteOutlined
} from '@ant-design/icons';
import { Report } from '../../types';

interface ManagementModalProps {
  open: boolean;
  report: Report | null;
  onClose: () => void;
  onSave: (values: any) => void;
}

const ManagementModal: React.FC<ManagementModalProps> = ({ open, report, onClose, onSave }) => {
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState('push');

  if (!report) return null;

  const mockUsers = [
    { id: '01387433', name: '罗克宸', role: '数据开发工程师', dept: 'TKJ7551.顺丰科技技术集团/大数据中心/...' },
    { id: '01387434', name: '张三', role: '产品经理', dept: '顺丰科技/产品中心' },
    { id: '01387435', name: '李四', role: '前端开发', dept: '顺丰科技/技术中心' },
  ];

  const ManagementSection = (
    <div className="py-4">
      <Form.Item 
        name="managers" 
        label={<span className="font-bold text-slate-700">报告管理人员</span>}
        extra="管理人员拥有编辑报告、修改权限的完整权限"
      >
        <Select
          mode="multiple"
          placeholder="选择管理人员"
          style={{ width: '100%' }}
          options={[
            { value: 'admin', label: '管理员 (Carin H.)' },
            { value: 'manager1', label: '张经理' },
            { value: 'manager2', label: '李总' },
          ]}
          tagRender={(props) => (
            <Tag closable={props.closable} onClose={props.onClose} className="flex items-center gap-1 bg-blue-50 border-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
              <Avatar size={14} icon={<UserOutlined />} className="bg-blue-200" />
              {props.label}
            </Tag>
          )}
        />
      </Form.Item>
    </div>
  );

  const PushSection = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Row gutter={24}>
          <Col span={12}>
            <Form.Item 
              name="publishScope" 
              label={<span className="flex items-center gap-1 text-xs font-bold text-slate-500 uppercase tracking-wider"><span className="text-red-500">*</span> 发布范围</span>}
              initialValue="private"
            >
              <Radio.Group>
                <Space size="large">
                  <Radio value="private">个人私有 <Tooltip title="仅个人可见"><InfoCircleOutlined className="text-slate-300" /></Tooltip></Radio>
                  <Radio value="market">报告市场 <Tooltip title="发布到公共市场"><InfoCircleOutlined className="text-slate-300" /></Tooltip></Radio>
                </Space>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item 
              name="publishOrg" 
              label={<span className="text-xs font-bold text-slate-500 uppercase tracking-wider">发布组织</span>}
            >
              <Input placeholder="请输入发布组织" className="rounded-lg" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item 
          name="pushTarget" 
          label={<span className="flex items-center gap-1 text-xs font-bold text-slate-500 uppercase tracking-wider"><span className="text-red-500">*</span> 推送对象</span>}
          initialValue="person"
        >
          <Radio.Group>
            <Space size="large">
              <Radio value="person">个人和群组</Radio>
              <Radio value="org">组织</Radio>
              <Radio value="pos">岗位</Radio>
            </Space>
          </Radio.Group>
        </Form.Item>
      </div>

      <div className="border border-slate-100 rounded-xl overflow-hidden flex h-[400px]">
        {/* Left: Personal */}
        <div className="flex-1 border-r border-slate-100 flex flex-col">
          <div className="p-3 bg-slate-50/50 border-b border-slate-100 font-bold text-xs text-slate-600">个人</div>
          <div className="p-3">
            <Input placeholder="搜索人员" prefix={<SearchOutlined className="text-slate-300" />} className="rounded-lg bg-slate-50 border-none" />
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {mockUsers.map(user => (
              <div key={user.id} className="flex items-start gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer group">
                <Checkbox className="mt-1" />
                <Avatar size={32} icon={<UserOutlined />} className="bg-blue-100 text-blue-600 shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-slate-700">{user.name} {user.id}</span>
                  <span className="text-[11px] text-slate-400 truncate">{user.role}</span>
                  <span className="text-[10px] text-slate-300 truncate">{user.dept}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Middle: Group */}
        <div className="flex-1 border-r border-slate-100 flex flex-col">
          <div className="p-3 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
            <span className="font-bold text-xs text-slate-600">群组(自定义)</span>
            <Space size={4}>
              <Button type="text" size="small" className="text-[10px] text-blue-600 p-0">群组管理</Button>
              <Button type="text" size="small" className="text-[10px] text-blue-600 p-0">全选</Button>
            </Space>
          </div>
          <div className="p-3">
            <Input placeholder="请输入群组名称" prefix={<SearchOutlined className="text-slate-300" />} className="rounded-lg bg-slate-50 border-none" />
          </div>
          <div className="flex-1 flex items-center justify-center">
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={<span className="text-slate-300 text-xs">暂无数据</span>} />
          </div>
        </div>

        {/* Right: Selected */}
        <div className="flex-1 flex flex-col bg-slate-50/20">
          <div className="p-3 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
            <span className="font-bold text-xs text-slate-600">已选(1)</span>
            <Space size={4}>
              <Button type="text" size="small" icon={<ImportOutlined />} className="text-[10px] text-blue-600 p-0">导入名单</Button>
              <Button type="text" size="small" icon={<DeleteOutlined />} className="text-[10px] text-blue-600 p-0">清空</Button>
            </Space>
          </div>
          <div className="p-3">
            <Input placeholder="请输入人员/群组名称" prefix={<SearchOutlined className="text-slate-300" />} className="rounded-lg bg-white border-slate-200" />
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <div className="flex items-center justify-between p-2 bg-white rounded-lg shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 min-w-0">
                <Avatar size={24} icon={<UserOutlined />} className="bg-slate-100 text-slate-400 shrink-0" />
                <span className="text-xs font-medium text-slate-700 truncate">罗克宸 01387433</span>
              </div>
              <Button type="text" size="small" icon={<CloseOutlined className="text-slate-300" />} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Modal
      title={
        <Space>
          <SettingOutlined className="text-blue-600" />
          <span>管理报告 - {report.title}</span>
        </Space>
      }
      open={open}
      onCancel={onClose}
      onOk={() => form.submit()}
      width={900}
      footer={[
        <Button key="cancel" onClick={onClose} className="rounded-lg px-6">关闭</Button>,
        <Button key="submit" type="primary" onClick={() => form.submit()} className="rounded-lg px-8 bg-blue-600">确认发送</Button>
      ]}
      centered
      className="management-modal"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onSave}
        className="mt-4"
      >
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            {
              key: 'managers',
              label: '报告管理人员',
              children: ManagementSection,
            },
            {
              key: 'push',
              label: '发布与推送设置',
              children: PushSection,
            },
          ]}
          className="custom-tabs"
        />
      </Form>
      <style>{`
        .management-modal .ant-modal-header {
          margin-bottom: 0;
          padding-bottom: 16px;
          border-bottom: 1px solid #f1f5f9;
        }
        .management-modal .ant-modal-body {
          padding-top: 0;
        }
        .custom-tabs .ant-tabs-nav {
          margin-bottom: 16px !important;
        }
        .custom-tabs .ant-tabs-tab {
          padding: 12px 0 !important;
          font-weight: 500;
        }
        .custom-tabs .ant-tabs-tab-active .ant-tabs-tab-btn {
          font-weight: 700;
        }
      `}</style>
    </Modal>
  );
};

export default ManagementModal;
