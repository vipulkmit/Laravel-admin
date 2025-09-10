<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Patient;
use App\Models\Doctor;
use App\Models\Appointment;

class DashboardController extends Controller
{
    public function index() {
        $patients = Patient::count();
        $doctors = Doctor::count();
        $appointments = Appointment::count();
        return view('admin.dashboard', compact('patients','doctors','appointments'));
    }
}
