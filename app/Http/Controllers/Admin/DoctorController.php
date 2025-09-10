<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Doctor;

class DoctorController extends Controller
{
    public function index(){ $list = Doctor::paginate(10); return view('admin.doctors.index', compact('list')); }
    public function create(){ return view('admin.doctors.create'); }
    public function store(Request $r){ Doctor::create($r->only('name','specialization','email','phone')); return redirect()->route('admin.doctors.index')->with('success','Doctor created'); }
    public function show($id){ $d = Doctor::findOrFail($id); return view('admin.doctors.show', compact('d')); }
    public function edit($id){ $d = Doctor::findOrFail($id); return view('admin.doctors.edit', compact('d')); }
    public function update(Request $r,$id){ $d = Doctor::findOrFail($id); $d->update($r->only('name','specialization','email','phone')); return redirect()->route('admin.doctors.index')->with('success','Doctor updated'); }
    public function destroy($id){ Doctor::findOrFail($id)->delete(); return redirect()->route('admin.doctors.index')->with('success','Doctor deleted'); }
}
