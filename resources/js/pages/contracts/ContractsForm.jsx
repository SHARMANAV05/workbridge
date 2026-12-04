import { useEffect, useState } from "react";
import "../../../css/ContractsForm.css";
import Select from 'react-select';
import dayjs from 'dayjs';
import { isNull, isSet } from "lodash";
// import { isSet } from "lodash";

function CreateContract() {

    const [quarterDropDown, setQuarterDropDown] = useState(true);
    const [invoiceType, setInvoiceType] = useState(0);
    const [invoice_recurrance_type, setInvoice_recurrance_type] = useState(null);
    const [startDate,setStartDate] = useState("");
    const [endDate,setEndDate] = useState("");
    const initialDurationTypeValue = 0;
    const [durationTypeValue, setDurationTypeValue] = useState(initialDurationTypeValue);
    const [totalDays,setTotalDays] = useState(0);
    const [totalMonths,setTotalMonths] = useState(0);
    const [organizationsData, setOrganizationsData] = useState([]);
    const [employeesData, setEmployeesData] = useState([]);
    const [orgContacts, setOrgContacts] = useState([]);
    const [billingRate, setBillingRate] = useState("");
    const [billRateDurCalc, setBillRateDurCalc] = useState(0);
    const [orgServAmt, setOrgServAmt] = useState(0);
    const [spareOrgServDeduction, setSpareOrgServDeduction] = useState(0);
    const [empServAmt, setEmpServAmt] = useState(0);
    const [spareEmpServDeduction, setSpareEmpServDeduction] = useState(0);
    const [selectedOrganizations, setSelectedOrganizations] = useState(null);
    const [selectedEmployees, setselectedEmployees] = useState(null);
    const [selectOrgContacts, setSelectOrgContacts] = useState(null);
    const orgOptions = organizationsData.map(orgData =>({                                        
                                        value: orgData.id,
                                        label: orgData.name                                        
                        }));

    const empOptions = employeesData.map(empData =>({
                                        value: empData.id,
                                        label: empData.first_name + ' ' + empData.last_name                                 
                        }));
    
    const orgContactsOptions = orgContacts.map(orgContactsData => ({
                                            value: orgContactsData.id,
                                            label: orgContactsData.contact_name
                                }));
                                
    
    const handleStartDate=(e)=>{

        const value=e.target.value;        
        setStartDate(value);
        setEndDate("");
        setTotalDays(0);
        setDurationTypeValue(initialDurationTypeValue);
        setInvoiceType(0);
        setInvoice_recurrance_type(null);       
        handleQuarterDropDown(value,endDate);
        updateDays(value,endDate);
        monthDifference(value,endDate);
        setBillingRate("");
        setBillRateDurCalc(0);
        setOrgServAmt(0);
        setSpareOrgServDeduction(0);
        setEmpServAmt(0);
        setSpareEmpServDeduction(0);
        alert('Please select Invoice Generation Part');

    }

    const handleEndDate = (e) => {

        const value=e.target.value;

        setEndDate(value);
        console.log("IsetEndD",
            isNull(value)
        );
        if(startDate < value){
            handleQuarterDropDown(startDate,value);
            updateDays(startDate,value);
            monthDifference(startDate,value);
            setInvoiceType(0);
            setBillingRate("");
            setOrgServAmt(0);
            setSpareOrgServDeduction(0);
            setEmpServAmt(0);
            setSpareEmpServDeduction(0);
            alert('Please select Invoice Generation Part');
        }
        else{
            alert("End-Date Earlier then the Start-Date");
            setEndDate("");
        }      
    }
    
    const handleQuarterDropDown = (start,end) => {
        if(start && end){

            const startObj = new Date(start);
            const endObj = new Date(end);

            const years = endObj.getFullYear() - startObj.getFullYear();
            const months = endObj.getMonth() - startObj.getMonth();

            const monthSpan = (years * 12) + months;
            console.log('Days: ',totalDays);
            if((Math.floor(monthSpan / 3)) <= 0){
                setQuarterDropDown(false);
            }
            else{
                setQuarterDropDown(true);
            }
            
        }
        
    }

    const updateDays = (start, end)  => {

        if(start && end){

            const startObj = new Date(start);
            const endObj = new Date(end);

            const diff = Math.ceil(
                (endObj-startObj)/(1000*60*60*24)
            );

            setTotalDays(diff>0 ? diff+1 : 0);
        }

    };

    const monthDifference = (start, end) => {

        if(start && end){

            const startObj = new Date(start);
            const endObj = new Date(end);

            const years = endObj.getFullYear() - startObj.getFullYear();
            const months = endObj.getMonth() - startObj.getMonth();

            setTotalMonths((years * 12) + months);
        }
    };
    
    const handleOnchageInvoiceType = (e) => {
        console.log(e.target.value);  
        const type = Number(e.target.value);
        // console.log('typekaType:', typeof(type));
        setInvoiceType(type);
        if((type) === 1){
            setDurationTypeValue(totalMonths);
            setInvoice_recurrance_type("Monthly");
        }
        else if ((type) === 2){
            setDurationTypeValue(Math.floor(totalMonths / 3));
            setInvoice_recurrance_type("Quarterly");
        }
        else if((type) === 3){
            setDurationTypeValue(totalDays);
            setInvoice_recurrance_type("Days");
        }
        else if((type) === 0){
            setDurationTypeValue(initialDurationTypeValue);
            setInvoice_recurrance_type("N/A");
        }

    }

    const handleOnChangeBillingRate = (e) => {
        const enteredBillingRate = Number(e.target.value);
        const duration = Number(durationTypeValue);

        // Base calculation
        const billRateDuration = Number((enteredBillingRate * duration).toFixed(2));

        // Organization service charge (15%)
        const orgServiceAmount = Number((billRateDuration * (15 / 100)).toFixed(2));

        // Organization amount
        const spareOrgDeduction = Number((billRateDuration + orgServiceAmount).toFixed(2));

        // Employee service charge (5%)
        const empServiceAmount = Number((billRateDuration * (5 / 100)).toFixed(2));

        // Remaining amount
        const spareEmpDeduction = Number((billRateDuration - empServiceAmount).toFixed(2));

        // Update React states
        setBillingRate(enteredBillingRate);
        setBillRateDurCalc(billRateDuration);
        setOrgServAmt(orgServiceAmount);
        setSpareOrgServDeduction(spareOrgDeduction);
        setEmpServAmt(empServiceAmount);
        setSpareEmpServDeduction(spareEmpDeduction);

        console.log(empServAmt);
        console.table({
            setBillingRate: {
                value: billingRate,
                type: typeof billingRate
            },
            setOrgServAmt: {
                value: orgServAmt,                
                type: typeof orgServAmt,
            },
            setSpareOrgServDeduction: {
                value: spareOrgServDeduction,                
                type: typeof spareOrgServDeduction,
            },
            setEmpServAmt: {
                value: empServAmt,                
                type: typeof empServAmt,
            },
            setSpareEmpServDeduction: {
                value: spareEmpServDeduction,                
                type: typeof spareEmpServDeduction,
            }
        });
    }

    useEffect(()=>{
        document.title = "Create Contract";

        fetch(`/api/organizations`)
            .then(res => res.json())
            .then(data => setOrganizationsData(data));

        fetch(`/api/employees`)
            .then(res => res.json())
            .then(data => setEmployeesData(data));

        fetch(`/api/organizations-contacts`)
            .then(res => res.json())
            .then(data => setOrgContacts(data));

        console.log('Data Loading');
    }, []);

    return (

        <>
            
            <main id="main-content">
            
            <div className="container-fluid p-4 mb-5 pb-5">
                <div
                    className="max-width-xxl mx-auto"
                    style={{ maxWidth: "1200px" }}
                >

                    {/* Breadcrumb */}

                    <div className="mb-4">

                        <nav aria-label="breadcrumb">

                            <ol className="breadcrumb mb-1">

                                <li className="breadcrumb-item">

                                    <a
                                        href="#"
                                        className="text-decoration-none text-muted"
                                    >
                                        Contracts
                                    </a>

                                </li>

                                <li
                                    className="breadcrumb-item active"
                                    aria-current="page"
                                >
                                    Create New
                                </li>

                            </ol>

                        </nav>

                        <h2 className="fw-bold text-primary">
                            Create Contract
                        </h2>

                        <p className="text-muted">
                            Draft a new service agreement for  internal or external placement.
                        </p>

                    </div>

                    <form>

                        {/* ===========================
                            Contract Information
                        =========================== */}

                        <div className="card p-4">

                            <div className="d-flex align-items-center mb-4">

                                <span className="material-symbols-outlined text-secondary me-2">
                                    info
                                </span>

                                <h5 className="mb-0 fw-bold text-primary">
                                    Contract Information
                                </h5>

                            </div>

                            <div className="row g-3">

                                <div className="col-md-4">

                                    <label className="form-label" htmlFor ="contract_code">
                                        Contract Code
                                    </label>
                                    <input
                                        id="contract_code" 
                                        name="contract_code" 
                                        type="text"
                                        className="form-control read-only-field"
                                        value="CON-2024-0089"
                                        readOnly
                                    />

                                </div>

                                <div className="col-md-4">

                                    <label className="form-label" htmlFor ="organization_name">
                                        Organization
                                    </label>

                                    <Select                                     
                                        id="organization_name" 
                                        name="organization_name"
                                        defaultValue=""
                                        options={orgOptions}
                                        value={selectedOrganizations}
                                        onChange={(option) => setSelectedOrganizations(option)}
                                        placeholder="Select Organization"
                                        isSearchable={true}
                                        maxMenuHeight={150}
                                        menuPortalTarget={document.body}
                                        styles={{menuPortal: base => ({...base, zIndex: 9999})}}                                        
                                    />                             

                                </div>

                                <div className="col-md-4">

                                    <label 
                                        className="form-label" 
                                        htmlFor ="organization_contact">
                                        Organization Contact
                                    </label>

                                    <Select 
                                        id="organization_contact" 
                                        name="organization_contact"
                                        options={orgContactsOptions}
                                        value={selectOrgContacts}
                                        onChange={(option) => setSelectOrgContacts(option)}
                                        placeholder="Select Representative"
                                        isSearchable={true}                                
                                        maxMenuHeight={150}
                                        menuPortalTarget={document.body}
                                        styles={{menuPortal: base => ({...base, zIndex: 9999})}}    
                                    />

                                </div>

                                <div className="col-md-4">

                                    <label 
                                        className="form-label" 
                                        htmlFor ="employee" 
                                        >
                                        Employee
                                    </label>

                                    <Select
                                        id="employee"
                                        name="employee"                                    
                                        defaultValue=""
                                        options={empOptions}
                                        value={selectedEmployees}
                                        onChange={(option) => setselectedEmployees(option)}
                                        placeholder="Select Employee"
                                        isSearchable={true}
                                        maxMenuHeight={150}
                                        menuPortalTarget={document.body}
                                        styles={{menuPortal: base => ({...base, zIndex: 9999})}}                                    
                                    />                                

                                </div>

                                <div className="col-md-8">

                                    <label 
                                        className="form-label"
                                        htmlFor ="contract_skill"
                                    >
                                        Contract Skill / Role
                                    </label>

                                    <input                                    
                                        id="contract_skill" 
                                        name="contract_skill"
                                        type="text"
                                        className="form-control"
                                        placeholder="e.g. Senior Frontend Engineer"
                                    />

                                </div>

                            </div>

                        </div>

                        {/* ===========================
                            Duration Card
                        =========================== */}

                        <div className="card p-4">

                            <div className="d-flex align-items-center mb-4">

                                <span className="material-symbols-outlined text-secondary me-2">
                                    calendar_today
                                </span>

                                <h5 className="mb-0 fw-bold text-primary">
                                    Duration & Invoice
                                </h5>

                            </div>

                            <div className="row g-3">

                                <div className="col-md-3">

                                    <label 
                                        className="form-label"  
                                        htmlFor ="start_date" 
                                    >
                                        Start Date
                                    </label>

                                    <input
                                        id="start_date" 
                                        name="start_date"
                                        type="date"
                                        className="form-control"
                                        value={startDate}
                                        onChange={handleStartDate}                                    
                                    />

                                </div>

                                <div className="col-md-3">

                                    <label 
                                        className="form-label"
                                        htmlFor ="end_date"
                                    >
                                        End Date
                                    </label>

                                    <input
                                        id="end_date" 
                                        name="end_date"                                    
                                        type="date"
                                        className="form-control"
                                        value={endDate}
                                        onChange={handleEndDate}
                                    />

                                </div>

                                <div className="col-md-3">

                                    <label 
                                        className="form-label" 
                                        htmlFor ="totalContractDays"
                                    >
                                        Total Contract Days
                                    </label>

                                    <input
                                        id="totalContractDays" 
                                        name="totalContractDays"                                   
                                        type="number"
                                        className="form-control read-only-field"
                                        value={totalDays}
                                        readOnly
                                    />

                                </div>

                                <div className="col-md-3">

                                    <label 
                                        className="form-label"
                                        htmlFor ="invoice_type"
                                    >
                                        Invoice Type
                                    </label>

                                    <select 
                                        className="form-select"                                     
                                        id="invoice_type"
                                        name="invoice_type"
                                        placeholder="Invoice Generation Type"
                                        value={invoiceType}
                                        onChange={handleOnchageInvoiceType}
                                    >
                                        <option 
                                            value={0}
                                            // disabled           
                                        >
                                            Select Invoice Generation Type
                                        </option>

                                        <option value={1}>
                                            Monthly
                                        </option>

                                        {quarterDropDown && ( 
                                            
                                            <option value={2}>
                                                Quarterly
                                            </option>
                                            
                                        )}

                                        <option value={3}>
                                            Daily
                                        </option>

                                    </select>

                                </div>

                            </div>

                        </div>

                        {/* ===========================
                            Financial Section
                        =========================== */}

                        <div className="row">

                            <div className="col-lg-8">

                                <div className="card p-4 h-100">

                                    <div className="d-flex align-items-center mb-4">

                                        <span className="material-symbols-outlined text-secondary me-2">
                                            payments
                                        </span>

                                        <h5 className="mb-0 fw-bold text-primary">
                                            Financial Details
                                        </h5>

                                    </div>

                                    <div className="row g-3">

                                        <div className="col-md-6">

                                            <label 
                                                className="form-label" 
                                                htmlFor ="billing_rate"
                                            >
                                                Billing Rate 
                                                {
                                                    isNull(invoice_recurrance_type) 
                                                    ? null 
                                                    : `( on ${invoice_recurrance_type} basis )`
                                                }
                                        
                                            </label>

                                            <input
                                                id="billing_rate" 
                                                name="billing_rate"                                            
                                                type="number"
                                                className="form-control"
                                                placeholder="0.00"
                                                value={billingRate}
                                                onChange={handleOnChangeBillingRate}
                                            />

                                        </div>

                                        <div className="col-md-6">

                                            <label 
                                                className="form-label" 
                                                htmlFor ="cont_days"
                                            >
                                                Duration as Per Generation Type
                                            </label>

                                            <input                                                                                     
                                                id="cont_days" 
                                                name="cont_days"
                                                type="number"
                                                className="form-control read-only-field"
                                                placeholder="0"
                                                value={durationTypeValue}
                                                readOnly                                              
                                            />

                                        </div>

                                        <div className="col-md-6">

                                            <label 
                                                className="form-label"
                                                htmlFor ="org_service_charge_perc"
                                            >
                                                Org Service Charge (%)
                                            </label>

                                            <select 
                                                className="form-select" 
                                                defaultValue="15%"
                                                id="org_service_charge_perc" 
                                                name="org_service_charge_perc"                                            
                                            >

                                                <option value={'5%'}>5%</option>
                                                <option value={'15%'}>15%</option>
                                                <option value={'25%'}>25%</option>

                                            </select>

                                        </div>

                                        <div className="col-md-6">

                                            <label 
                                                className="form-label"
                                                htmlFor ="emp_service_charge_perc"
                                            >
                                                Employee Service Charge (%)
                                            </label>

                                            <select 
                                                className="form-select" 
                                                defaultValue="5%"
                                                id="emp_service_charge_perc" 
                                                name="emp_service_charge_perc"
                                            >

                                                <option value={'5%'}>5%</option>
                                                <option value={'10%'}>10%</option>

                                            </select>

                                        </div>

                                    </div>

                                </div>

                            </div>

                            <div className="col-lg-4">

                                <div className="card summary-card p-4 shadow">

                                    <h6 className="text-uppercase opacity-50 mb-4 border-bottom border-white border-opacity-10 pb-2">
                                        Financial Summary
                                    </h6>

                                    <div className="summary-item">

                                        <span className="summary-label">
                                            Org Service Amt:
                                        </span>

                                        <span className="summary-value">
                                            {orgServAmt}
                                        </span>

                                    </div>

                                    <div className="summary-item">

                                        <span className="summary-label">
                                            Emp Service Amt:
                                        </span>

                                        <span className="summary-value">
                                            {empServAmt}
                                        </span>

                                    </div>

                                    <div className="border-top border-white border-opacity-10 pt-3 mt-2">

                                        <div className="summary-item mb-1">

                                            <span className="summary-label">
                                                Client Payable:
                                            </span>

                                            <span className="summary-value text-info fs-3">
                                                {spareOrgServDeduction}
                                            </span>

                                        </div>

                                        <div className="summary-item">

                                            <span className="summary-label">
                                                Employee Receivable:
                                            </span>

                                            <span className="summary-value fs-3">
                                                {spareEmpServDeduction}
                                            </span>

                                        </div>

                                    </div>

                                    <div className="mt-4 p-3 rounded bg-white bg-opacity-10 text-center">

                                        <small className="opacity-75">
                                            {
                                                durationTypeValue === 0
                                                ? "No Duration Selected Yet"
                                                : `Values based on a ${durationTypeValue} ${invoice_recurrance_type} cycle.`
                                            }
                                            
                                        </small>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* ===========================
                            Governance
                        =========================== */}

                        <div className="card p-4 mt-4">

                            <div className="d-flex align-items-center mb-4">

                                <span className="material-symbols-outlined text-secondary me-2">
                                    assignment_turned_in
                                </span>

                                <h5 className="mb-0 fw-bold text-primary">
                                    Governance & Feedback
                                </h5>

                            </div>

                            <div className="row g-3 mb-4">

                                <div className="col-md-4">

                                    <label 
                                        className="form-label"
                                        htmlFor ="offer_status"
                                    >
                                        Offer Status
                                    </label>

                                    <select 
                                        className="form-select"
                                        id="offer_status" 
                                        name="offer_status"                                   
                                    >

                                        <option>Draft</option>
                                        <option>Sent</option>

                                    </select>

                                </div>

                                <div className="col-md-4">

                                    <label 
                                        className="form-label"
                                        htmlFor ="contract_status"
                                    >
                                        Contract Status
                                    </label>

                                    <select 
                                        className="form-select" 
                                        id="contract_status" 
                                        name="contract_status"
                                    >
                                        <option>Pending Approval</option>
                                        <option>Active</option>

                                    </select>

                                </div>

                                <div className="col-md-4">

                                    <label 
                                        className="form-label"
                                        htmlFor ="payment_status"
                                    >
                                        Payment Status
                                    </label>

                                    <select 
                                        className="form-select" 
                                        id="payment_status" 
                                        name="payment_status"
                                    >

                                        <option>Not Started</option>
                                        <option>In Progress</option>

                                    </select>

                                </div>

                            </div>

                            <div>

                                <label 
                                    className="form-label"
                                    htmlFor ="internal_marks"
                                >
                                    Internal Remarks
                                </label>

                                <textarea
                                    id="internal_marks" 
                                    name="internal_marks"                                
                                    className="form-control"
                                    rows={4}
                                    placeholder="Add confidential notes or special conditions..."
                                />

                            </div>

                        </div>

                    </form>

                </div>

            </div>

    <footer className="bottom-bar">

        <div
            className="max-width-xxl mx-auto d-flex justify-content-between align-items-center"
            style={{ maxWidth: "1200px" }}
        >

            <div className="d-none d-sm-flex align-items-center text-muted">

                <span className="material-symbols-outlined me-2 text-primary">
                    auto_fix_high
                </span>

                <small>
                    Unsaved changes will be lost if you leave.
                </small>

            </div>

            <div className="d-flex gap-3 w-100 w-sm-auto justify-content-end">

                <button
                    type="button"
                    className="btn btn-outline-secondary px-4 fw-bold"
                >
                    Reset
                </button>

                <button
                    type="submit"
                    className="btn btn-primary px-5 fw-bold shadow"
                >
                    Save Contract
                </button>

            </div>

        </div>

    </footer>

            </main>
        </>                       


    );

}

export default CreateContract;