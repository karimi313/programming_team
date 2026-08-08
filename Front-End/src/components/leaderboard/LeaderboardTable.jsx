import React from 'react';
import { Table, Badge } from 'react-bootstrap';
import { FaTrophy, FaStar, FaCode } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const LeaderboardTable = ({ users, loading = false }) => {
  const { t } = useTranslation();

  const getMedal = (index) => {
    if (index === 0) return <FaTrophy className="text-warning" />;
    if (index === 1) return <FaTrophy className="text-secondary" />;
    if (index === 2) return <FaTrophy className="text-danger" />;
    return index + 1;
  };

  if (loading) {
    return <div className="text-center py-4">{t('common.loading') || 'در حال بارگذاری...'}</div>;
  }

  if (!users || users.length === 0) {
    return <div className="text-center py-4 text-muted">{t('common.noData') || 'داده‌ای وجود ندارد'}</div>;
  }

  return (
    <Table striped hover responsive className="shadow-sm">
      <thead>
        <tr>
          <th>#</th>
          <th>{t('common.name') || 'نام'}</th>
          <th>{t('common.skills') || 'مهارت‌ها'}</th>
          <th>{t('common.projects') || 'پروژه‌ها'}</th>
          <th>{t('common.rating') || 'امتیاز'}</th>
          <th>{t('common.experience') || 'سطح'}</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, index) => (
          <tr key={user._id} className={index < 3 ? 'table-success' : ''}>
            <td>
              <span className="fs-5">{getMedal(index)}</span>
            </td>
            <td>
              <div className="d-flex align-items-center gap-2">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    width="30"
                    height="30"
                    className="rounded-circle"
                  />
                ) : (
                  <FaCode size={24} className="text-secondary" />
                )}
                <span className="fw-bold">{user.name}</span>
              </div>
            </td>
            <td>
              {(user.skills || []).slice(0, 2).map((skill, i) => (
                <Badge key={i} bg="secondary" className="me-1">
                  {skill}
                </Badge>
              ))}
            </td>
            <td>{user.projectsCount || 0}</td>
            <td>
              <div className="d-flex align-items-center gap-1">
                <FaStar className="text-warning" />
                <span>{user.rating || 0}</span>
              </div>
            </td>
            <td>
              <Badge bg={
                user.experienceLevel === 'Lead' ? 'danger' :
                user.experienceLevel === 'Senior' ? 'warning' :
                user.experienceLevel === 'Mid-Level' ? 'info' : 'secondary'
              }>
                {user.experienceLevel}
              </Badge>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default LeaderboardTable;