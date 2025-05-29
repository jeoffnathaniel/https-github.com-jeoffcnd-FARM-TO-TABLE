import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../css/Sales.css';
import Footer from '../../components/Footer';
import bestSellerIcon from '../../assets/best-seller.png';
import salesIcon from '../../assets/sales.png';
import SideNav from '../../components/SideNav';
import { DataGrid, gridClasses } from '@mui/x-data-grid';
import { Box } from '@mui/material';
import HeaderAdmin from '../../components/HeaderAdmin';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const periodComparator = (a, b) => {
    var dateA;
    var dateB;

    if (a.includes(" - ")) {
        dateA = new Date(a.split(" - ")[0]);
        dateB = new Date(b.split(" - ")[0]);

    } else {
        dateA = new Date(a);
        dateB = new Date(b);
    }
    return dateA - dateB;
};

const Sales = () => {
    const [period, setSelectedPeriod] = useState('All-time');
    const [totalSales, setTotalSales] = useState(0);
    const [topProduct, setTopProduct] = useState('');
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const columns = [
        ...(period !== 'All-time' ? [{ field: 'period', headerName: `${period}`, sortComparator: periodComparator, width: 240, rowSpanValueGetter: (value, row) => row?.period, }] : []),
        { field: 'productName', sortable: false, headerName: 'Product Name', width: 200, rowSpanValueGetter: () => null, },
        { field: 'quantity', sortable: false, headerName: 'Quantity Sold', width: 180, rowSpanValueGetter: () => null, },
        {
            field: 'income', sortable: false, headerName: 'Product Income', width: 180, rowSpanValueGetter: () => null,
            valueFormatter: (value) => {
                return `P${parseFloat(value).toFixed(2)}`;
            },
        },
        ...(period !== 'All-time' ? [{
            field: 'periodTotal', headerName: 'Period Income', width: 180, rowSpanValueGetter: (value, row) => row?.periodTotal,
            valueFormatter: (value) => {
                return `P${parseFloat(value).toFixed(2)}`;
            },
        }] : []),

    ];
    const [sortModel, setSortModel] = useState([
        { field: 'period', sort: 'desc' }
    ]);
    const fetchSales = async (period) => {
        try {
            let response;
            if (period == 'Week') {
                response = await axios.get('api/orders/sales/report/period?period=weekly');
            } else if (period == 'Month') {
                response = await axios.get('api/orders/sales/report/period?period=monthly');
            } else if (period == 'Year') {
                response = await axios.get('api/orders/sales/report/period?period=yearly');
            } else {
                response = await axios.get('api/orders/sales/report');
            }
            console.log('Fetched sales:', response.data.items);


            setSales(response.data.items);

            setError(null);

        } catch (error) {
            setError('Failed to fetch sales');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const fetchTotalSales = async () => {
            try {
                const response = await axios.get('api/orders/sales/report');
                console.log('Fetched total sales:', response.data.totalSales);
                setTotalSales(response.data.totalSales);
                setError(null);
            } catch (error) {
                setError('Failed to fetch total sales');
            }
        };
        fetchTotalSales();
    }, [totalSales]);

    useEffect(() => {
        const fetchTopProduct = async () => {
            try {
                const response = await axios.get('api/orders/sales/top-product');
                console.log('Fetched top product:', response.data.topproduct);
                setTopProduct(response.data.topproduct);
                setError(null);
            } catch (error) {
                setError('Failed to fetch top product');
            }
        };
        fetchTopProduct();
    }, [totalSales]);

    useEffect(() => {
        fetchSales(period);
    }, [period]);

    // PDF generation function
    const handleGeneratePDF = () => {
        const doc = new jsPDF();
        doc.text('Sales Report', 14, 16);
        const tableColumn = columns.map(col => col.headerName);
        const tableRows = sales.map(row => {
            return columns.map(col => {
                let value = row[col.field];
                if (col.valueFormatter) {
                    value = col.valueFormatter(value);
                }
                return value !== undefined ? value : '';
            });
        });
        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 22,
            styles: { fontSize: 10 },
            headStyles: { fillColor: [123, 162, 63] },
        });
        doc.save('sales_report.pdf');
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="sales-page">
            <HeaderAdmin />
            <div className="main-content">
                <SideNav/>
                <div className="sales-bg">
                    <div className="sales-container">
                        <div className="sales-header-flex">
                            <h1 className="sales-title">Sales Report</h1>
                            <div className="sales-controls">
                                <button className="pdf-btn" onClick={handleGeneratePDF}>Generate PDF</button>
                                <select className='dropdown-sales'
                                    value={period} 
                                    onChange={(e) => setSelectedPeriod(e.target.value)}
                                >
                                    <option value="All-time">All-Time</option>
                                    <option value="Year">Yearly</option>
                                    <option value="Month">Monthly</option>
                                    <option value="Week">Weekly</option>
                                </select>
                            </div>
                        </div>
                        <div className="top-total">
                            <p>
                                <img src={salesIcon} className="user-icon" alt="user" />
                                TOTAL SALES <br /> P{totalSales}
                            </p>
                            <p>
                                <img src={bestSellerIcon} className="user-icon" alt="user" />
                                BEST-SELLING PRODUCT <br /> {topProduct}
                            </p>
                        </div>
                        <Box sx={{ overflow: "auto" }}>

                            <Box className="sales-table" >
                                <DataGrid
                                    rows={sales}
                                    getRowId={(row) => `${row.period}-${row.productId}-${row.transactionId}`}
                                    columns={columns}
                                    getRowHeight={() => 'auto'}
                                    rowSpanning
                                    sortingOrder={['desc', 'asc']}
                                    sortModel={period !== 'All-time' ? sortModel : []}
                                    onSortModelChange={(model) => setSortModel(model)}
                                    sx={{
                                        [`& .${gridClasses.cell}`]: {
                                            py: 1,
                                        },
                                    }}
                                />
                            </Box>
                        </Box>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Sales;