<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Appointment;
use App\Models\Patient;
use App\Models\Doctor;

class AppointmentController extends Controller
{
    public function index(){ $list = Appointment::with(['patient','doctor'])->paginate(10); return view('admin.appointments.index', compact('list')); }
    public function create(){ $patients = Patient::all(); $doctors = Doctor::all(); return view('admin.appointments.create', compact('patients','doctors')); }
    public function store(Request $r){ Appointment::create($r->only('patient_id','doctor_id','scheduled_at','status')); return redirect()->route('admin.appointments.index')->with('success','Appointment created'); }
    public function show($id){ $a = Appointment::with(['patient','doctor'])->findOrFail($id); return view('admin.appointments.show', compact('a')); }
    public function edit($id){ $a = Appointment::findOrFail($id); $patients = Patient::all(); $doctors = Doctor::all(); return view('admin.appointments.edit', compact('a','patients','doctors')); }
    public function update(Request $r,$id){ $a = Appointment::findOrFail($id); $a->update($r->only('patient_id','doctor_id','scheduled_at','status')); return redirect()->route('admin.appointments.index')->with('success','Appointment updated'); }
    public function destroy($id){ Appointment::findOrFail($id)->delete(); return redirect()->route('admin.appointments.index')->with('success','Appointment deleted'); }
}
