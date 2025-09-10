<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Patient;

class PatientController extends Controller
{
    public function index(){ $list = Patient::paginate(10); return view('admin.patients.index', compact('list')); }
    public function create(){ return view('admin.patients.create'); }
    public function store(Request $r){ Patient::create($r->only('name','age','gender','email','phone')); return redirect()->route('admin.patients.index')->with('success','Patient created'); }
    public function show($id){ $p = Patient::findOrFail($id); return view('admin.patients.show', compact('p')); }
    public function edit($id){ $p = Patient::findOrFail($id); return view('admin.patients.edit', compact('p')); }
    public function update(Request $r,$id){ $p = Patient::findOrFail($id); $p->update($r->only('name','age','gender','email','phone')); return redirect()->route('admin.patients.index')->with('success','Patient updated'); }
    public function destroy($id){ Patient::findOrFail($id)->delete(); return redirect()->route('admin.patients.index')->with('success','Patient deleted'); }
}
