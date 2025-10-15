// DataTable.jsx
import React, { useState, useMemo } from 'react';
import './index.css';

// Sample data array simulating the table rows with detailed fields
const sampleData = [
  {
    id: 1,
    name: 'Prayan',
    email: 'parv4@yopmail.com',
    managerEmail: 'trial+employee@xto10x.com',
    enps: 56,
    mrxScore: 42,
    dateOfJoining: '28-02-2023',
    tenureCurrentRole: '19 months',
    totalAttrition: '11%',
    tenure: '16 months',
  },
  {
    id: 2,
    name: 'Jolie',
    email: 'james6@yopmail.com',
    managerEmail: 'james1@yopmail.com',
    enps: 55,
    mrxScore: 35,
    dateOfJoining: '06-01-2022',
    tenureCurrentRole: '12 months',
    totalAttrition: '10%',
    tenure: '25 months',
  },
  {
    id: 3,
    name: 'Joshua',
    email: 'james9@yopmail.com',
    managerEmail: 'james1@yopmail.com',
    enps: 50,
    mrxScore: 50,
    dateOfJoining: '28-07-2023',
    tenureCurrentRole: '9 months',
    totalAttrition: '15%',
    tenure: '19 months',
    talentCardLink: '#', // some link or action for "Talent Card"
  },
  {
    id: 4,
    name: 'Parth',
    email: 'parv6@yopmail.com',
    managerEmail: 'trial+employee@xto10x.com',
    enps: 56,
    mrxScore: 42,
    dateOfJoining: '26-09-2023',
    tenureCurrentRole: '19 months',
    totalAttrition: '11%',
    tenure: '16 months',
  },
  {
    id: 5,
    name: 'Yuvan',
    email: 'yash3@yopmail.com',
    managerEmail: 'yash1@yopmail.com',
    enps: 50,
    mrxScore: 50,
    dateOfJoining: '05-10-2022',
    tenureCurrentRole: '9 months',
    totalAttrition: '15%',
    tenure: '19 months',
  },
  {
    id: 6,
    name: 'Yashree',
    email: 'yash7@yopmail.com',
    managerEmail: 'yash1@yopmail.com',
    enps: 30,
    mrxScore: 30,
    dateOfJoining: '26-09-2023',
    tenureCurrentRole: '6 months',
    totalAttrition: '20%',
    tenure: '24 months',
  },
  {
    id: 7,
    name: 'Yakshita',
    email: 'yaksh3@yopmail.com',
    managerEmail: 'yaksh1@yopmail.com',
    enps: 55,
    mrxScore: 35,
    dateOfJoining: '11-09-2023',
    tenureCurrentRole: '18 months',
    totalAttrition: '10%',
    tenure: '25 months',
  },
];

// Utility to get initials from a full name
const getInitials = (name) => {
  if (!name) return '';
  const names = name.trim().split(' ');
  if (names.length === 1) return names[0][0].toUpperCase();
  return (names[0][0] + names[1][0]).toUpperCase();
};

const columns = [
  { key: 'name', label: 'NAME' },
  { key: 'managerEmail', label: 'MANAGER EMAIL' },
  { key: 'enps', label: 'ENPS' },
  { key: 'mrxScore', label: 'MRX SCORE' },
  { key: 'dateOfJoining', label: 'DATE OF JOINING' },
  { key: 'tenureCurrentRole', label: 'TENURE IN CURRENT ROLE' },
  { key: 'totalAttrition', label: 'TOTAL ATTRITION' },
  { key: 'tenure', label: 'TENURE' },
  { key: 'talentCard', label: '' }, // for Talent Card button/link column
];

const DataTable = () => {
  const [filterText, setFilterText] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [selectedRowId, setSelectedRowId] = useState(null);

  // Sorting handler toggling asc/desc on column click
  const onSort = (key) => {
    if (key === 'talentCard') return; // no sorting on empty column

    let direction = 'ascending';
    if (
      sortConfig.key === key &&
      sortConfig.direction === 'ascending'
    ) {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Filter and sort the data
  const filteredData = useMemo(() => {
    let filtered = sampleData.filter(item => {
      // Global search in name or email
      return (
        item.name.toLowerCase().includes(filterText.toLowerCase()) ||
        item.email.toLowerCase().includes(filterText.toLowerCase())
      );
    });

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];

        // For numeric values, convert to number if possible
        if (typeof aVal === 'string' && aVal.match(/^\d+$/)) {
          aVal = Number(aVal);
          bVal = Number(bVal);
        }

        if (!aVal) aVal = '';
        if (!bVal) bVal = '';

        if (aVal < bVal) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return filtered;
  }, [filterText, sortConfig]);

  // Sort arrow icon
  const renderSortArrow = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <span className="sort-arrow">&uarr;&darr;</span>;
    }

    if (sortConfig.direction === 'ascending') {
      return <span className="sort-arrow">&#9650;</span>;
    }
    return <span className="sort-arrow">&#9660;</span>;
  };

  return (
    <div className="datatable-wrapper">
      <h2>Data Table Assignment</h2>

      <input
        className="search-input"
        type="text"
        placeholder="Search by Username or Email Id"
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
        aria-label="Search Table"
      />

      <div className="table-container">
        <table className="datatable" role="grid" aria-label="Employee Data Table">
          <colgroup>
            <col style={{ width: '22%' }} />
            <col style={{ width: '18%' }} />
            <col style={{ width: '6%' }} />
            <col style={{ width: '6%' }} />
            <col style={{ width: '10%' }} />
            <col style={{ width: '14%' }} />
            <col style={{ width: '8%' }} />
            <col style={{ width: '12%' }} />
            <col style={{ width: '6%' }} />
          </colgroup>
          <thead>
            <tr>
              {columns.map(col => (
                <th
                  key={col.key}
                  onClick={() => onSort(col.key)}
                  className={col.key !== 'talentCard' ? 'sortable' : ''}
                  tabIndex={col.key !== 'talentCard' ? 0 : -1}
                  onKeyPress={e => {
                    if (e.key === 'Enter' && col.key !== 'talentCard') {
                      onSort(col.key);
                    }
                  }}
                  aria-sort={
                    sortConfig.key === col.key
                      ? sortConfig.direction === 'ascending'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                  scope="col"
                >
                  {col.label} {col.key !== 'talentCard' && renderSortArrow(col.key)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map(row => (
                <tr
                  key={row.id}
                  className={row.id === selectedRowId ? 'selected-row' : ''}
                  onClick={() => setSelectedRowId(row.id)}
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      setSelectedRowId(row.id);
                    }
                  }}
                >
                  {/* Name with avatar and email */}
                  <td>
                    <div className="user-info">
                      <div className="avatar" aria-hidden="true">
                        {getInitials(row.name)}
                      </div>
                      <div className="user-text">
                        <strong>{row.name}</strong>
                        <div className="user-email">{row.email}</div>
                      </div>
                    </div>
                  </td>

                  {/* Manager Email */}
                  <td>{row.managerEmail}</td>

                  {/* ENPS */}
                  <td>{row.enps}</td>

                  {/* MRX Score */}
                  <td>{row.mrxScore}</td>

                  {/* Date of Joining */}
                  <td>{row.dateOfJoining}</td>

                  {/* Tenure in Current Role */}
                  <td>{row.tenureCurrentRole}</td>

                  {/* Total Attrition */}
                  <td>{row.totalAttrition}</td>

                  {/* Tenure */}
                  <td>{row.tenure}</td>

                  {/* Talent Card clickable */}
                  <td>
                    {row.talentCardLink ? (
                      <a
                        href={row.talentCardLink}
                        className="talent-card-link"
                        onClick={e => e.stopPropagation()}
                      >
                        Talent Card &rarr;
                      </a>
                    ) : (
                      ''
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="no-data">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;