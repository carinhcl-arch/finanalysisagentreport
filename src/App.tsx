import React, { useState } from 'react';
import { Layout, Tabs, ConfigProvider, theme, message } from 'antd';
import Sidebar from './components/Layout/Sidebar';
import ReportList from './components/Reports/ReportList';
import FolderPane from './components/Reports/FolderPane';
import { Report, Folder } from './types';

const { Content } = Layout;

const mockReports: Report[] = [
  { id: '1', title: '2024Q1 财务分析报告', creator: 'Carin H.', owner: 'Carin H.', updatedAt: '2024-03-24', status: 'published', folderId: 'f1' },
  { id: '2', title: '用户行为路径 analysis', creator: 'Carin H.', owner: 'Carin H.', updatedAt: '2024-03-23', status: 'draft', folderId: 'f2' },
  { id: '3', title: '市场竞品对比调研', creator: 'Admin', owner: 'Admin', updatedAt: '2024-03-22', status: 'shared-edit', folderId: 'f3' },
  { id: '4', title: '区域销售业绩看板', creator: 'System', owner: '销售部', updatedAt: '2024-03-21', status: 'shared-view', folderId: 'f1' },
  { id: '5', title: '新产品发布效果评估', creator: 'Carin H.', owner: 'Carin H.', updatedAt: '2024-03-20', status: 'draft', folderId: 'f2' },
  { id: '6', title: '供应链成本优化方案', creator: 'Carin H.', owner: 'Carin H.', updatedAt: '2024-03-19', status: 'published', folderId: 'f1' },
  { id: '7', title: '全球物流效率分析', creator: 'Logistics Team', owner: 'Logistics Team', updatedAt: '2024-03-18', status: 'shared-view', folderId: 'f2' },
  { id: '8', title: '客户满意度调查汇总', creator: 'CX Dept', owner: 'CX Dept', updatedAt: '2024-03-17', status: 'shared-edit', folderId: 'f3' },
];

const initialFolders: Folder[] = [
  { id: 'f1', name: '整体经营分析', count: 3 },
  { id: 'f2', name: '收入分析', count: 3 },
  { id: 'f3', name: '成本分析', count: 2 },
];

export default function App() {
  const [activeNav, setActiveNav] = useState('my-reports');
  const [mainTab, setMainTab] = useState('created');
  const [folders, setFolders] = useState<Folder[]>(initialFolders);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);

  const handleAddFolder = (name: string) => {
    const newFolder: Folder = {
      id: `f${Date.now()}`,
      name,
      count: 0
    };
    setFolders([...folders, newFolder]);
    message.success('文件夹创建成功');
  };

  const handleRenameFolder = (id: string, newName: string) => {
    setFolders(folders.map(f => f.id === id ? { ...f, name: newName } : f));
    message.success('文件夹重命名成功');
  };

  const handleDeleteFolder = (id: string) => {
    setFolders(folders.filter(f => f.id !== id));
    if (selectedFolderId === id) setSelectedFolderId(null);
    message.success('文件夹已删除');
  };

  const getFilteredReports = () => {
    let filtered = mockReports;
    
    // Filter by main tab
    if (mainTab === 'created') {
      filtered = filtered.filter(r => r.status === 'published' || r.status === 'draft');
    } else {
      filtered = filtered.filter(r => r.status === 'shared-edit' || r.status === 'shared-view');
    }

    // Filter by folder
    if (selectedFolderId) {
      filtered = filtered.filter(r => r.folderId === selectedFolderId);
    }

    return filtered;
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1d4ed8',
          borderRadius: 12,
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          colorBgContainer: '#ffffff',
          colorBgLayout: '#f8fbff',
        },
        components: {
          Tabs: {
            titleFontSize: 15,
            horizontalItemPadding: '12px 24px',
            itemSelectedColor: '#1d4ed8',
            inkBarColor: '#1d4ed8',
          },
          Button: {
            borderRadius: 8,
            controlHeight: 36,
          },
          Card: {
            borderRadiusLG: 16,
          },
        },
      }}
    >
      <Layout className="min-h-screen bg-[#f8fbff]">
        <Sidebar 
          activeKey={activeNav} 
          onSelect={setActiveNav} 
        />
        
        <Layout className="bg-transparent">
          <Content className="p-6 lg:p-10">
            <div className="max-w-[1600px] mx-auto">
              <header className="mb-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">我的报告</h1>
                  </div>
                </div>
              </header>

              <div className="flex gap-8 items-start">
                {/* Folder Management Pane */}
                <div className="sticky top-10 h-[calc(100vh-180px)]">
                  <FolderPane 
                    folders={folders}
                    selectedFolderId={selectedFolderId}
                    onSelectFolder={setSelectedFolderId}
                    onAddFolder={handleAddFolder}
                    onRenameFolder={handleRenameFolder}
                    onDeleteFolder={handleDeleteFolder}
                  />
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center justify-between">
                    <Tabs
                      activeKey={mainTab}
                      onChange={setMainTab}
                      className="report-sub-tabs"
                      items={[
                        { key: 'created', label: '我创建的' },
                        { key: 'pushed', label: '推送给我的' },
                      ]}
                    />
                  </div>
                  <ReportList 
                    mainTab={mainTab as any} 
                    reports={getFilteredReports()} 
                  />
                </div>
              </div>
            </div>
          </Content>
        </Layout>
      </Layout>

      <style>{`
        .report-sub-tabs .ant-tabs-nav::before {
          border-bottom: 1px solid #f1f5f9 !important;
        }
        .report-sub-tabs .ant-tabs-tab {
          margin-right: 32px !important;
          padding: 12px 0 !important;
          color: #64748b !important;
          font-weight: 500 !important;
          transition: all 0.2s ease !important;
        }
        .report-sub-tabs .ant-tabs-tab:hover {
          color: #1d4ed8 !important;
        }
        .report-sub-tabs .ant-tabs-tab-active .ant-tabs-tab-btn {
          color: #1d4ed8 !important;
          font-weight: 600 !important;
        }
        
        .animate-in {
          animation-fill-mode: both;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in-from-bottom {
          from { transform: translateY(1rem); }
          to { transform: translateY(0); }
        }
        .fade-in { animation-name: fade-in; }
        .slide-in-from-bottom-4 { animation-name: slide-in-from-bottom; }
      `}</style>
    </ConfigProvider>
  );
}
