// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";

// Pages
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import TrademarkRegistration from "./pages/quotation/TrademarkRegistration";
import TrademarkModification from "./pages/quotation/TrademarkModification";
import TrademarkTransfer from "./pages/quotation/TrademarkTransfer";
import TrademarkRenewal from "./pages/quotation/TrademarkRenewal";
import MultipleCountries from "./pages/quotation/MultipleCountries";
import InternationalCart from "./pages/quotation/InternationalCart";
import SearchProposal from "./pages/searchproposal/SearchProposal";
import TrademarkRegistrationEditor from "./pages/edit/TrademarkRegistrationEditor";
import TrademarkModificationEditor from "./pages/edit/TrademarkModificationEditor";
import TrademarkTransferEditor from "./pages/edit/TrademarkTransferEditor";
import TrademarkRenewalEditor from "./pages/edit/TrademarkRenewalEditor";
import AddTrademarkRegistrationCountries from "./pages/add/AddTrademarkRegistrationCountries";
import DeleteTrademarkRegistrationCountries from "./pages/delete/DeleteTrademarkRegistrationCountries";

// Routes
import { ROUTES } from "./config/routes"

// Private Route
import PrivateRoutes from "./components/PrivateRoutes";

const App = () => {
	return (

		<Routes>
			{/* Auth routes outside main layout */}
			<Route path={ROUTES.LOGIN} element={<Login />} />
			<Route path={ROUTES.SIGNUP} element={<Signup />} />

			<Route path={ROUTES.DASHBOARD} element={
				<PrivateRoutes>
					<Layout />
				</PrivateRoutes>
			}>
				{/* Quotation routes */}
				<Route path={ROUTES.TRADEMARK_REGISTRATION} element={<TrademarkRegistration />} />
				<Route path={ROUTES.TRADEMARK_MODIFICATION} element={<TrademarkModification />} />
				<Route path={ROUTES.TRADEMARK_TRANSFER} element={<TrademarkTransfer />} />
				<Route path={ROUTES.TRADEMARK_RENEWAL} element={<TrademarkRenewal />} />
				<Route path={ROUTES.MULTIPLE_COUNTRIES} element={<MultipleCountries />} />
				<Route path={ROUTES.INTERNATIONAL_CART} element={<InternationalCart />} />

				{/* Adds */}
				<Route path={ROUTES.ADD_TRADEMARK_REGISTRATION} element={<AddTrademarkRegistrationCountries />} />

				{/* Search Proposal */}
				<Route path={ROUTES.SEARCH_PROPOSAL} element={<SearchProposal />} />

				{/* Edits*/}
				<Route path={ROUTES.EDIT_TRADEMARK_REGISTRATION} element={<TrademarkRegistrationEditor />} />
				<Route path={ROUTES.EDIT_TRADEMARK_MODIFICATION} element={<TrademarkModificationEditor />} />
				<Route path={ROUTES.EDIT_TRADEMARK_TRANSFER} element={<TrademarkTransferEditor />} />
				<Route path={ROUTES.EDIT_TRADEMARK_RENEWAL} element={<TrademarkRenewalEditor />} />

				{/* Deletes */}
				<Route path={ROUTES.DELETE_TRADEMARK_REGISTRATION} element={<DeleteTrademarkRegistrationCountries />} />

				{/* Default or fallback route */}
				<Route index element={<div className="text-center mt-10">Welcome to the Dashboard</div>} />
			</Route>
		</Routes>
	);
};

export default App;
