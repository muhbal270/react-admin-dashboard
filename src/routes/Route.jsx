import { Route, Routes } from 'react-router-dom'

//pages
import DashboardPage from '../pages/admin/DashboardPage';
import TemplateIndex from '../pages/admin/template/TemplateIndex';
import TemplateCreate from '../pages/admin/template/TemplateCreate';
import TemplateEdit from '../pages/admin/template/TemplateEdit';

const Router = () => {
    return (
        <>
            <Routes>
                <Route path="/admin/dashboard" element={<DashboardPage />} />
                <Route path="/admin/template" element={<TemplateIndex />} />
                <Route path="/admin/template/create" element={<TemplateCreate />} />
                <Route path="/admin/template/edit" element={<TemplateEdit />} />
            </Routes>
        </>
    )
}

export default Router;