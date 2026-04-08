import React, { useState } from 'react';
import { Button, Input, List, Modal, Space, Tooltip, Dropdown, message } from 'antd';
import { 
  FolderOutlined, 
  PlusOutlined, 
  EllipsisOutlined, 
  EditOutlined, 
  DeleteOutlined,
  FolderAddOutlined,
  SearchOutlined
} from '@ant-design/icons';
import { Folder } from '../../types';

interface FolderPaneProps {
  folders: Folder[];
  selectedFolderId: string | null;
  onSelectFolder: (id: string | null) => void;
  onAddFolder: (name: string) => void;
  onRenameFolder: (id: string, newName: string) => void;
  onDeleteFolder: (id: string) => void;
}

const FolderPane: React.FC<FolderPaneProps> = ({ 
  folders, 
  selectedFolderId, 
  onSelectFolder, 
  onAddFolder, 
  onRenameFolder, 
  onDeleteFolder 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'rename'>('add');
  const [currentFolderName, setCurrentFolderName] = useState('');
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');

  const handleOpenAdd = () => {
    setModalMode('add');
    setCurrentFolderName('');
    setIsModalOpen(true);
  };

  const handleOpenRename = (folder: Folder) => {
    setModalMode('rename');
    setCurrentFolderName(folder.name);
    setEditingFolderId(folder.id);
    setIsModalOpen(true);
  };

  const handleOk = () => {
    if (!currentFolderName.trim()) {
      message.warning('请输入文件夹名称');
      return;
    }
    if (modalMode === 'add') {
      onAddFolder(currentFolderName);
    } else if (editingFolderId) {
      onRenameFolder(editingFolderId, currentFolderName);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (folder: Folder) => {
    Modal.confirm({
      title: '确认删除文件夹',
      content: `确定要删除文件夹 "${folder.name}" 吗？文件夹内的报告将移动到 "未分类"。`,
      okText: '确认',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => onDeleteFolder(folder.id),
    });
  };

  const filteredFolders = folders.filter(f => 
    f.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="w-64 bg-white border border-slate-100 rounded-2xl flex flex-col h-full shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
        <span className="font-bold text-slate-800">文件夹管理</span>
        <Tooltip title="新建文件夹">
          <Button 
            type="text" 
            size="small" 
            icon={<FolderAddOutlined className="text-blue-600" />} 
            onClick={handleOpenAdd}
          />
        </Tooltip>
      </div>

      <div className="p-3">
        <Input
          placeholder="搜索文件夹..."
          prefix={<SearchOutlined className="text-slate-400" />}
          size="small"
          className="rounded-lg bg-slate-50 border-none"
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-4">
        <div 
          className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 mb-1 ${
            selectedFolderId === null ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
          }`}
          onClick={() => onSelectFolder(null)}
        >
          <div className="flex items-center gap-3">
            <FolderOutlined className={selectedFolderId === null ? 'text-blue-500' : 'text-slate-400'} />
            <span>全部报告</span>
          </div>
        </div>

        {filteredFolders.map(folder => (
          <div 
            key={folder.id}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 mb-1 group ${
              selectedFolderId === folder.id ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
            }`}
            onClick={() => onSelectFolder(folder.id)}
          >
            <div className="flex items-center gap-3 truncate">
              <FolderOutlined className={selectedFolderId === folder.id ? 'text-blue-500' : 'text-slate-400'} />
              <span className="truncate">{folder.name}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className={`text-[10px] px-1.5 rounded-full transition-colors ${
                selectedFolderId === folder.id ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
              }`}>
                {folder.count || 0}
              </span>
              
              <Dropdown
                trigger={['click']}
                menu={{
                  items: [
                    { key: 'rename', label: '重命名', icon: <EditOutlined />, onClick: (e) => { e.domEvent.stopPropagation(); handleOpenRename(folder); } },
                    { key: 'delete', label: '删除', icon: <DeleteOutlined />, danger: true, onClick: (e) => { e.domEvent.stopPropagation(); handleDelete(folder); } },
                  ]
                }}
              >
                <Button 
                  type="text" 
                  size="small" 
                  icon={<EllipsisOutlined />} 
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={e => e.stopPropagation()}
                />
              </Dropdown>
            </div>
          </div>
        ))}
      </div>

      <Modal
        title={modalMode === 'add' ? '新建文件夹' : '重命名文件夹'}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={() => setIsModalOpen(false)}
        okText={modalMode === 'add' ? '创建' : '保存'}
        cancelText="取消"
        centered
      >
        <div className="py-4">
          <Input
            placeholder="请输入文件夹名称"
            value={currentFolderName}
            onChange={e => setCurrentFolderName(e.target.value)}
            onPressEnter={handleOk}
            autoFocus
            prefix={<FolderOutlined className="text-slate-300" />}
            className="h-10 rounded-lg"
          />
        </div>
      </Modal>
    </div>
  );
};

export default FolderPane;
